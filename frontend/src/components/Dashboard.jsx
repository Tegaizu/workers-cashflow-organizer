import { useAppContext } from "../context/AppContext";

export default function Dashboard() {
  const { shift, totals } = useAppContext();

  const actual = Number(shift.actualClosingCash || 0);
  const expected = totals.expectedClosingCash;
  const difference =
    shift.actualClosingCash === "" ? null : actual - expected;

  return (
    <section className="card">
      <h3>Dashboard</h3>

      <div className="stats-grid">
        <div className="stat-box">
          <span>Opening Cash</span>
          <strong>€{totals.openingCash.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Pay-ins</span>
          <strong>€{totals.payIns.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Expenses</span>
          <strong>€{totals.expenses.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Worker Payments</span>
          <strong>€{totals.workerPayments.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Expected Closing Cash</span>
          <strong>€{totals.expectedClosingCash.toFixed(2)}</strong>
        </div>

        <div className="stat-box">
          <span>Actual Closing Cash</span>
          <strong>
            {shift.actualClosingCash === ""
              ? "—"
              : `€${Number(shift.actualClosingCash).toFixed(2)}`}
          </strong>
        </div>
      </div>

      {difference !== null && (
        <div className="info-box" style={{ marginTop: "16px" }}>
          Difference: <strong>€{difference.toFixed(2)}</strong>
        </div>
      )}
    </section>
  );
}