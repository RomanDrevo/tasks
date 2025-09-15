// src/store/tasksSlice.ts
import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit'
import type { Task, TaskStatus } from '../types/task'
import { TasksAPI } from '../api/tasks'
import type { RootState } from './index'

const adapter = createEntityAdapter<Task>({
    // selectId: t => t.id,
    sortComparer: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
})

type FiltersState = {
    query: string
    status: TaskStatus | 'all'
    sortByDateDesc: boolean
}
type TasksState = ReturnType<typeof adapter.getInitialState> & {
    loading: boolean
    error?: string
    filters: FiltersState
}

const initialState: TasksState = {
    ...adapter.getInitialState(),
    loading: false,
    filters: { query: '', status: 'all', sortByDateDesc: true },
}

// --- thunks (async)
export const fetchTasks = createAsyncThunk('tasks/fetch', async () => {
    return await TasksAPI.list()
})

export const createTask = createAsyncThunk('tasks/create', async (payload: { title: string; description?: string }) => {
    return await TasksAPI.create({ ...payload, status: 'pending' })
})

export const updateTask = createAsyncThunk(
    'tasks/update',
    async ({ id, patch }: { id: string; patch: Partial<Omit<Task, 'id'>> }) => {
        return await TasksAPI.update(id, patch)
    },
)

export const deleteTask = createAsyncThunk('tasks/delete', async (id: string) => {
    await TasksAPI.remove(id)
    return id
})

// --- slice
const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setQuery(state, action) {
            state.filters.query = action.payload as string
        },
        setStatus(state, action) {
            state.filters.status = action.payload as TasksState['filters']['status']
        },
        setSortByDateDesc(state, action) {
            state.filters.sortByDateDesc = action.payload as boolean
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchTasks.pending, state => {
                state.loading = true
                state.error = undefined
            })
            .addCase(fetchTasks.fulfilled, (state, action) => {
                adapter.setAll(state, action.payload)
                state.loading = false
            })
            .addCase(fetchTasks.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to load'
            })
            .addCase(createTask.fulfilled, (state, action) => {
                adapter.addOne(state, action.payload) // оптимистика возможна через .pending
            })
            .addCase(updateTask.fulfilled, (state, action) => {
                adapter.upsertOne(state, action.payload)
            })
            .addCase(deleteTask.fulfilled, (state, action) => {
                adapter.removeOne(state, action.payload)
            })
    },
})

export const { setQuery, setStatus, setSortByDateDesc } = tasksSlice.actions
export default tasksSlice.reducer

// --- selectors
const baseSelector = (s: RootState) => s.tasks
export const tasksSelectors = adapter.getSelectors<RootState>(baseSelector)

export const selectFilters = createSelector(baseSelector, s => s.filters)

export const selectFiltered = createSelector(
    tasksSelectors.selectAll,
    selectFilters,
    (all, { query, status, sortByDateDesc }) => {
        const q = query.trim().toLowerCase()
        let res = q ? all.filter(t => t.title.toLowerCase().includes(q)) : all
        if (status !== 'all') res = res.filter(t => t.status === status)
        res = [...res].sort((a, b) =>
            sortByDateDesc
                ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        )
        return res
    },
)
