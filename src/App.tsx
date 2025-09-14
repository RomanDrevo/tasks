import { AppRouter } from './router/AppRouter';

// Оболочка приложения может содержать глобальные провайдеры (темы, toasts и т.д.)
export default function App() {
    return <AppRouter />;
}
