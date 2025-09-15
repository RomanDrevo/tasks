// import { useEffect, useMemo, useState } from 'react';
// import type {Task, TaskStatus} from '../types/task';
// import { TasksAPI } from '../api/tasks';
//
//
// // Кастомный хук: централизуем загрузку, фильтрацию, поиск и CRUD
// export function useTasks() {
//     const [data, setData] = useState<Task[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string>();
//     const [query, setQuery] = useState('');
//     const [status, setStatus] = useState<TaskStatus | 'all'>('all');
//     const [sortByDateDesc, setSortByDateDesc] = useState(true);
//
//     useEffect(() => {
//         let mounted = true;
//         setLoading(true);
//         setError(undefined);
//         TasksAPI.list()
//             .then(items => {
//                 if (mounted) setData(items);
//             })
//             .catch(e => {
//                 console.log("--->>>error: ", e)
//                 setError(e?.message ?? 'Failed to load')
//             })
//             .finally(() => setLoading(false));
//         return () => {
//             mounted = false;
//         };
//     }, []);
//
//
//
//     const filtered = useMemo(() => {
//         // 1) Поиск по title (кейс-инсенситив)
//         const q = query.trim().toLowerCase();
//         let res = data.filter(t => (q ? t.title.toLowerCase().includes(q) : true));
//         // 2) Фильтр по статусу
//         if (status !== 'all') res = res.filter(t => t.status === status);
//         // 3) Сортировка по дате
//         res.sort((a, b) =>
//             sortByDateDesc
//                 ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
//                 : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
//         );
//         return res;
//     }, [data, query, status, sortByDateDesc]);
//
//     async function createTask(input: { title: string; description?: string }) {
//         const task = await TasksAPI.create({ ...input, status: 'pending' });
//         setData(prev => [task, ...prev]); // оптимистично добавляем вверх
//     }
//
//     async function updateTask(id: string, patch: Partial<Omit<Task, 'id'>>) {
//         const updated = await TasksAPI.update(id, patch);
//         setData(prev => prev.map(t => (t.id === id ? updated : t)));
//     }
//
//     async function deleteTask(id: string) {
//         await TasksAPI.remove(id);
//         setData(prev => prev.filter(t => t.id !== id));
//     }
//
//     return {
//         data: filtered,
//         raw: data,
//         loading,
//         error,
//         query,
//         setQuery,
//         status,
//         setStatus,
//         sortByDateDesc,
//         setSortByDateDesc,
//         createTask,
//         updateTask,
//         deleteTask,
//     };
// }



// src/hooks/useTasks.ts
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import {
    fetchTasks,
    createTask as createTaskThunk,
    updateTask as updateTaskThunk,
    deleteTask as deleteTaskThunk,
    selectFiltered,
    selectFilters,
    tasksSelectors,
    setQuery as setQueryAction,
    setStatus as setStatusAction,
    setSortByDateDesc as setSortAction,
} from '../store/tasksSlice';
import type { Task, TaskStatus } from '../types/task';

export function useTasks() {
    const dispatch = useDispatch<AppDispatch>();

    // 1) Данные и состояния берём из slice через селекторы
    const data       = useSelector(selectFiltered);              // отфильтрованный/отсортированный список
    const raw        = useSelector(tasksSelectors.selectAll);    // «сырые» entities без фильтров
    const loading    = useSelector((s: RootState) => s.tasks.loading);
    const error      = useSelector((s: RootState) => s.tasks.error);
    const { query, status, sortByDateDesc } = useSelector(selectFilters);

    // 2) Первичная загрузка (тонкая защита от повторной подгрузки, если данные уже есть)
    useEffect(() => {
        if (!raw.length) dispatch(fetchTasks());
    }, [dispatch, raw.length]);

    // 3) Обёртки под set* и CRUD — чтобы UI не знать про dispatch/типы экшенов
    const setQuery = (q: string) =>
        dispatch(setQueryAction(q));

    const setStatus = (s: TaskStatus | 'all') =>
        dispatch(setStatusAction(s));

    const setSortByDateDesc = (v: boolean) =>
        dispatch(setSortAction(v));

    const createTask = (input: { title: string; description?: string }) =>
        dispatch(createTaskThunk(input));

    const updateTask = (id: string, patch: Partial<Omit<Task, 'id'>>) =>
        dispatch(updateTaskThunk({ id, patch }));

    const deleteTask = (id: string) =>
        dispatch(deleteTaskThunk(id));

    return {
        // совместимый с прежним API возврат
        data,            // отфильтрованные + отсортированные задачи
        raw,             // полный список без фильтров
        loading,
        error,
        query,
        setQuery,
        status,
        setStatus,
        sortByDateDesc,
        setSortByDateDesc,
        createTask,
        updateTask,
        deleteTask,
    };
}
