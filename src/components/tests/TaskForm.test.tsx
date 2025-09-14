import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskForm } from '../TaskForm'

// Тестируем два режима: создание и редактирование
describe('TaskForm', () => {
    test('creates new task with title only', async () => {
        const user = userEvent.setup()
        const onSubmit = vi.fn().mockResolvedValue(undefined)

        render(<TaskForm onSubmit={onSubmit} />)

        // Пишем только title и сабмитим
        await user.type(screen.getByPlaceholderText(/Title \*/i), 'New Task')
        await user.click(screen.getByRole('button', { name: /save/i }))

        // Проверяем payload
        expect(onSubmit).toHaveBeenCalledWith({ title: 'New Task', description: undefined })
    })

    test('edits existing task and allows cancel', async () => {
        const user = userEvent.setup()
        const onSubmit = vi.fn().mockResolvedValue(undefined)
        const onCancel = vi.fn()

        render(<TaskForm initial={{ title: 'Old', description: 'desc' }} onSubmit={onSubmit} onCancel={onCancel} />)

        // Отредактируем заголовок
        await user.clear(screen.getByPlaceholderText(/Title \*/i))
        await user.type(screen.getByPlaceholderText(/Title \*/i), 'Updated')
        await user.click(screen.getByRole('button', { name: /save/i }))

        expect(onSubmit).toHaveBeenCalledWith({ title: 'Updated', description: 'desc' })

        // Проверим cancel (не обязателен, но полезен)
        await user.click(screen.getByRole('button', { name: /cancel/i }))
        expect(onCancel).toHaveBeenCalled()
    })
})
