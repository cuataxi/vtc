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

const authStyles = `
  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: #f3f4f6;
  }

  #root {
    width: 100%;
    max-width: none;
    min-height: 100vh;
    margin: 0;
    border: 0;
    text-align: left;
    display: block;
  }

  .auth-page {
    width: 100%;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 35px 24px;
    background: #f3f4f6;
    font-family: Inter, Arial, sans-serif;
  }

  .auth-layout {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    width: 100%;
    max-width: 1050px;
    min-height: 620px;
    height: auto;
    background: #fff;
    border: 1px solid #e0e3e8;
    border-radius: 22px;
    box-shadow: 0 18px 55px rgba(26, 35, 45, .09);
    overflow: hidden;
  }

  .auth-aside {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
    padding: 46px 42px 38px;
    overflow: hidden;
    color: #fff;
    background: #17212c;
  }

  .auth-aside::before,
  .auth-aside::after {
    position: absolute;
    content: "";
    border: 1px solid rgba(255,255,255,.09);
    border-radius: 50%;
    pointer-events: none;
  }

  .auth-aside::before {
    right: -155px;
    bottom: -175px;
    width: 440px;
    height: 440px;
  }

  .auth-aside::after {
    right: -85px;
    bottom: -105px;
    width: 300px;
    height: 300px;
    border-color: rgba(245,169,0,.25);
  }

  .auth-brand {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    color: #fff;
    font-size: 27px;
    font-weight: 800;
    letter-spacing: -1.3px;
  }

  .auth-brand-mark {
    display: grid;
    place-items: center;
    flex: 0 0 42px;
    width: 42px;
    height: 42px;
    color: #17212c;
    background: #f5a900;
    border-radius: 12px;
    font-size: 20px;
    font-weight: 800;
  }

  .auth-aside-content {
    position: relative;
    z-index: 1;
    max-width: 370px;
    margin: 45px 0;
  }

  .auth-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 22px;
    color: #f5c65f;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.8px;
    text-transform: uppercase;
  }

  .auth-eyebrow::before {
    width: 24px;
    height: 2px;
    content: "";
    background: #f5a900;
  }

  .auth-aside h2 {
    margin: 0 0 19px;
    color: #fff;
    font-size: clamp(31px, 3.5vw, 43px);
    font-weight: 700;
    line-height: 1.16;
    letter-spacing: -1.7px;
  }

  .auth-aside h2 span {
    color: #f5a900;
  }

  .auth-aside-description {
    max-width: 330px;
    color: #b8c1cb;
    font-size: 14px;
    line-height: 1.85;
  }

  .auth-aside-footer {
    position: relative;
    z-index: 1;
    color: #8995a2;
    font-size: 11px;
  }

  .auth-form-side {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    padding: 48px clamp(28px, 5vw, 65px);
    background: #fff;
  }

  .auth-form-content {
    width: 100%;
    max-width: 390px;
    min-width: 0;
    margin: auto;
  }

  .auth-mobile-brand {
    display: none;
  }

  .auth-heading {
    margin: 0 0 10px;
    color: #17212c;
    font-size: 31px;
    font-weight: 750;
    line-height: 1.2;
    letter-spacing: -1.1px;
  }

  .auth-subtitle {
    margin: 0 0 30px;
    color: #697586;
    font-size: 14px;
    line-height: 1.7;
  }

  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 17px;
    width: 100%;
  }

  .auth-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  .auth-field label {
    color: #293442;
    font-size: 13px;
    font-weight: 650;
  }

  .auth-password-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
  }

  .auth-forgot-password {
    color: #a66f00;
    font-size: 12px;
    font-weight: 650;
    cursor: default;
  }

  .auth-input-wrap {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
  }

  .auth-input {
    display: block;
    width: 100%;
    min-width: 0;
    height: 49px;
    padding: 0 15px;
    color: #17212c;
    background: #fff;
    border: 1px solid #d9dde3;
    border-radius: 9px;
    outline: none;
    font-family: inherit;
    font-size: 14px;
    line-height: normal;
  }

  .auth-input::placeholder {
    color: #9aa3ae;
  }

  .auth-input:focus {
    border-color: #f5a900;
    box-shadow: 0 0 0 3px rgba(245,169,0,.13);
  }

  .auth-input.has-action {
    padding-right: 48px;
  }

  .auth-password-toggle {
    position: absolute;
    right: 10px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    padding: 7px;
    color: #748091;
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  .auth-password-toggle svg {
    width: 18px;
    height: 18px;
  }

  .auth-password-toggle:hover {
    color: #17212c;
  }

  .auth-error {
    margin: 0;
    color: #c0392b;
    font-size: 12px;
    line-height: 1.5;
  }

  .auth-submit {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 50px;
    margin-top: 5px;
    padding: 12px 18px;
    color: #17212c;
    background: #f5a900;
    border: 0;
    border-radius: 9px;
    font-family: inherit;
    font-size: 14px;
    font-weight: 750;
    cursor: pointer;
    transition: background .2s ease;
  }

  .auth-submit:hover {
    background: #e99d00;
  }

  .auth-switch {
    margin: 24px 0 0;
    color: #748091;
    text-align: center;
    font-size: 13px;
    line-height: 1.7;
  }

  .auth-switch a {
    color: #a66f00;
    font-weight: 700;
    text-decoration: none;
  }

  .auth-switch a:hover {
    color: #8f6100;
    text-decoration: underline;
  }

  @media (max-width: 760px) {
    .auth-page {
      padding: 20px 14px;
    }

    .auth-layout {
      grid-template-columns: 1fr;
      max-width: 470px;
      min-height: 0;
    }

    .auth-aside {
      display: none;
    }

    .auth-form-side {
      padding: 38px 30px 34px;
    }

    .auth-mobile-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 32px;
      color: #17212c;
      font-size: 23px;
      font-weight: 800;
    }

    .auth-mobile-brand .auth-brand-mark {
      flex-basis: 37px;
      width: 37px;
      height: 37px;
      font-size: 18px;
    }

    .auth-heading {
      font-size: 28px;
    }
  }

  @media (max-width: 380px) {
    .auth-form-side {
      padding: 28px 20px;
    }

    .auth-page {
      padding: 12px;
    }

    .auth-subtitle {
      margin-bottom: 24px;
    }

    .auth-form {
      gap: 14px;
    }
  }
`;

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
    <>
      <style>{authStyles}</style>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="*"
            element={<RoleRouteResolver />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
