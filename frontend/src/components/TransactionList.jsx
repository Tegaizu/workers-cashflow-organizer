import { useAppContext } from "../context/AppContext";

export default function TransactionList() {
  const { transactions, removeTransaction } = useAppContext();

  return (
    <section className="card">
      <h3>Recorded Transactions</h3>

      {transactions.length === 0 ? (
        <p>No transactions recorded yet.</p>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="transaction-item">
              <div>
                <strong>{transaction.description}</strong>

                <div className="transaction-meta">
                  Type: {transaction.type} | Amount: €
                  {Number(transaction.amount).toFixed(2)}
                </div>

                {transaction.type === "worker" && (
                  <div className="transaction-meta">
                    {transaction.entryTime} - {transaction.exitTime} | Hours:{" "}
                    {Number(transaction.hoursWorked).toFixed(2)} | Rate: €
                    {Number(transaction.hourlyRate).toFixed(2)}
                  </div>
                )}

                {transaction.recordedBy && (
                  <div className="transaction-meta">
                    Recorded by: {transaction.recordedBy}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeTransaction(transaction.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}