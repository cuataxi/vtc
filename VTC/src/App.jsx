import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import { roleRoutes, resolveRoute } from './routes.jsx';

import './App.css';
import './components/Auth.css';

function RoleRouteResolver() {
  const location = useLocation();

  const resolvedRoute = resolveRoute(location.pathname);

  if (resolvedRoute) {
    const Page = resolvedRoute.route.element;

    return <Page {...resolvedRoute.params} />;
  }

  const isRolePath = Object.values(roleRoutes).some(({ prefix }) =>
    location.pathname === prefix ||
    location.pathname.startsWith(`${prefix}/`)
  );

  if (isRolePath) {
    return (
      <main>
        <h1>Page introuvable</h1>
        <p>Cette page n'est pas disponible.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Page introuvable</h1>
      <p>Cette page n'est pas disponible.</p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<RoleRouteResolver />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
