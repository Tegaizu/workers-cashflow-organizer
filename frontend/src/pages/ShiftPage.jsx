import Dashboard from "../components/Dashboard";
import ShiftForm from "../components/ShiftForm";
import { useAppContext } from "../context/AppContext";

export default function ShiftPage() {
  const { startNewShift } = useAppContext();

  function handleStartNewShift() {
    const confirmed = window.confirm(
      "Start a new shift at €200? The current active shift will be archived and the current transaction list will be cleared."
    );

    if (confirmed) {
      startNewShift();
    }
  }

  return (
    <div className="page-stack">
      <div className="card">
        <h3>Shift Actions</h3>
        <div className="button-row">
          <button type="button" onClick={handleStartNewShift}>
            Start New Shift at €200
          </button>
        </div>
      </div>

      <Dashboard />
      <ShiftForm />
    </div>
  );
}