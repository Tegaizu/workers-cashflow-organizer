import { useAppContext } from "../context/AppContext";

export default function Reports() {
  const { shiftHistory } = useAppContext();

  return (
    <section className="card">
      <h3>Reports</h3>
      <p>Archived shifts are listed below.</p>

      <div className="button-row">
        <button type="button">Export Shift Report</button>
        <button type="button">Export Monthly Report</button>
      </div>

      <div className="transaction-list">
        {shiftHistory.length === 0 ? (
          <div className="info-box">No archived shifts yet.</div>
        ) : (
          shiftHistory.map((item) => (
            <div key={item.id} className="transaction-item">
              <div>
                <strong>
                  {item.shift.date || "No date"} — {item.shift.receptionist || "No receptionist"}
                </strong>
                <div className="transaction-meta">
                  Opening cash: €{Number(item.shift.openingCash || 0).toFixed(2)}
                </div>
                <div className="transaction-meta">
                  Actual closing cash:{" "}
                  {item.shift.actualClosingCash === ""
                    ? "—"
                    : `€${Number(item.shift.actualClosingCash).toFixed(2)}`}
                </div>
                <div className="transaction-meta">
                  Transactions archived: {item.transactions.length}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}