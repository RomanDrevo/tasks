import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PrivateRoute } from './PrivateRoute';
import { LoginPage } from '../pages/LoginPage';
import { TasksPage } from '../pages/TasksPage';
import { TaskDetailsPage } from '../pages/TaskDetailsPage';

export function AppRouter() {
    const auth = useAuth();

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage auth={auth} />} />
                <Route
                    path="/tasks"
                    element={
                        <PrivateRoute authed={auth.isAuthed}>
                            <TasksPage auth={auth} />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/tasks/:id"
                    element={
                        <PrivateRoute authed={auth.isAuthed}>
                            <TaskDetailsPage />
                        </PrivateRoute>
                    }
                />
                <Route path="*" element={<LoginPage auth={auth} />} />
            </Routes>
        </BrowserRouter>
    );
}
