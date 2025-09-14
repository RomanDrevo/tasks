import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from '../LoginPage'

function renderLogin(auth: any) {
    return render(
        <MemoryRouter initialEntries={['/login']}>
            <Routes>
                <Route path="/login" element={<LoginPage auth={auth} />} />
                <Route path="/tasks" element={<div>Tasks Page</div>} />
            </Routes>
        </MemoryRouter>
    )
}

test('successful login redirects to /tasks', async () => {
    const user = userEvent.setup()
    const auth = { login: vi.fn().mockResolvedValue({ token: 'mock-token' }) }

    renderLogin(auth)

    await user.clear(screen.getByPlaceholderText(/email/i))
    await user.type(screen.getByPlaceholderText(/email/i), 'me@example.com')
    await user.type(screen.getByPlaceholderText(/password/i), '123456')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    // После успешного логина мы должны увидеть страницу задач
    expect(await screen.findByText(/tasks page/i)).toBeInTheDocument()
})
