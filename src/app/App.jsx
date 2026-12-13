import AppRoutes from './routes.jsx';
import { AccountSessionProvider } from '../features/accounts/AccountSession.jsx';

export default function App() {
  return <AccountSessionProvider><AppRoutes /></AccountSessionProvider>;
}
