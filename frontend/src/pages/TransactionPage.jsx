import PayInForm from "../components/PayTemp";
import ExpenseForm from "../components/ExpenseForm";
import WorkerPayment from "../components/WorkerPayment";
import TransactionList from "../components/TransactionList";

export default function TransactionsPage() {
  return (
    <div className="page-stack">
      <PayInForm />
      <ExpenseForm />
      <WorkerPayment />
      <TransactionList />
    </div>
  );
}