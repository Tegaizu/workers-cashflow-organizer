import { Routes, Route, NavLink, Navigate } from "react-router";
import LoginPage from "./pages/LoginPage";
import ShiftPage from "./pages/ShiftPage";
import TransactionsPage from "./pages/TransactionPage";
import ReportsPage from "./pages/ReportsPage";
import { useAppContext } from "./context/AppContext";

function ProtectedRoute({ children }) {
  const { currentUser } = useAppContext();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function App() {
  const { currentUser, logout } = useAppContext();

  if (!currentUser) {
    return (
      <main className="login-layout">
        <LoginPage />
      </main>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Cashflow App</h1>

        <div className="user-box">
          <div>
            Logged in as <strong>{currentUser.fullName}</strong>
          </div>
          <div className="user-role">{currentUser.role}</div>
        </div>

        <nav>
          <NavLink to="/shift" className="nav-link">
            Shift
          </NavLink>
          <NavLink to="/transactions" className="nav-link">
            Transactions
          </NavLink>
          <NavLink to="/reports" className="nav-link">
            Reports
          </NavLink>
        </nav>

        <button type="button" className="logout-button" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/shift" replace />} />
          <Route
            path="/shift"
            element={
              <ProtectedRoute>
                <ShiftPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute>
                <TransactionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <ReportsPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/shift" replace />} />
        </Routes>
      </main>
    </div>
  );
}