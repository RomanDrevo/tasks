import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskTable } from '../TaskTable'
import { MemoryRouter } from 'react-router-dom'

const tasks = [
    { id: '1', title: 'A', status: 'pending', createdAt: new Date().toISOString() },
    { id: '2', title: 'B', status: 'done', createdAt: new Date().toISOString() },
] as const

test('renders tasks and fires actions', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const onEdit = vi.fn()
    const onDelete = vi.fn()

    render(
        <MemoryRouter>
            <TaskTable items={[...tasks]} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        </MemoryRouter>
    )

    // Есть строки и названия
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()

    // Тоггл статуса
    await user.click(screen.getAllByRole('button', { name: /mark/i })[0])
    expect(onToggle).toHaveBeenCalledWith('1')

    // Edit
    await user.click(screen.getAllByRole('button', { name: /edit/i })[0])
    expect(onEdit).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }))

    // Delete
    await user.click(screen.getAllByRole('button', { name: /delete/i })[1])
    expect(onDelete).toHaveBeenCalledWith('2')
})

test('links to details page', () => {
    render(
        <MemoryRouter>
            <TaskTable items={[...tasks]} onToggle={() => {}} onEdit={() => {}} onDelete={() => {}} />
        </MemoryRouter>
    )
    // Ссылка на /tasks/:id присутствует
    const link = screen.getByRole('link', { name: 'A' })
    expect(link).toHaveAttribute('href', '/tasks/1')
})
