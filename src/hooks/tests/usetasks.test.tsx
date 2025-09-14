import { renderHook, act } from '@testing-library/react'
import { useTasks } from '../useTasks'
import * as api from '../../api/tasks'

// Мокаем API, чтобы не делать реальные запросы
vi.mock('../../api/tasks')

const sample = [
    { id: '1', title: 'Alpha', status: 'pending', createdAt: '2024-01-01T00:00:00.000Z' },
    { id: '2', title: 'Beta',  status: 'done',    createdAt: '2024-02-01T00:00:00.000Z' },
]

describe('useTasks', () => {
    beforeEach(() => {
        vi.resetAllMocks()
        ;(api.TasksAPI.list as any).mockResolvedValue(sample)
        ;(api.TasksAPI.create as any).mockImplementation(async ({ title, description, status }) => ({
            id: '3', title, description, status, createdAt: '2024-03-01T00:00:00.000Z'
        }))
        ;(api.TasksAPI.update as any).mockImplementation(async (_id: string, patch: any) => ({
            ...sample[0], ...patch
        }))
        ;(api.TasksAPI.remove as any).mockResolvedValue(undefined)
    })

    test('loads data and filters/sorts', async () => {
        const { result } = renderHook(() => useTasks())
        // Начальная загрузка
        expect(result.current.loading).toBe(true)

        // Дождёмся выполнения эффекта
        await act(async () => {})

        expect(result.current.loading).toBe(false)
        expect(result.current.data).toHaveLength(2)

        // Поиск по названию
        act(() => { result.current.setQuery('alp') })
        expect(result.current.data.map(t => t.title)).toEqual(['Alpha'])

        // Фильтр по статусу
        act(() => { result.current.setQuery(''); result.current.setStatus('done') })
        expect(result.current.data.map(t => t.title)).toEqual(['Beta'])

        // Сортировка по дате (по умолчанию newest first)
        act(() => { result.current.setStatus('all') })
        // Beta (февраль) должна быть перед Alpha (январь)
        expect(result.current.data.map(t => t.title)).toEqual(['Beta', 'Alpha'])
    })

    test('create / update / delete', async () => {
        const { result } = renderHook(() => useTasks())
        await act(async () => {}) // дождаться initial load

        // create
        await act(async () => {
            await result.current.createTask({ title: 'Gamma' })
        })
        expect(result.current.raw.some(t => t.title === 'Gamma')).toBe(true)

        // update
        await act(async () => {
            await result.current.updateTask('1', { status: 'done' })
        })
        expect(result.current.raw.find(t => t.id === '1')?.status).toBe('done')

        // delete
        await act(async () => {
            await result.current.deleteTask('2')
        })
        expect(result.current.raw.find(t => t.id === '2')).toBeUndefined()
    })
})
