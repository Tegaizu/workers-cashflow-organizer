import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const initialForm = {
  description: "",
  amount: "",
  date: ""
};

export default function ExpenseForm() {
  const { addTransaction } = useAppContext();
  const [form, setForm] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.description || !form.amount) {
      alert("Please fill in description and amount.");
      return;
    }

    addTransaction({
      type: "expense",
      description: form.description,
      amount: Number(form.amount),
      date: form.date
    });

    setForm(initialForm);
  }

  return (
    <section className="card">
      <h3>Expense Form</h3>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="description"
          placeholder="Expense description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount (€)"
          value={form.amount}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <button type="submit">Add Expense</button>
      </form>
    </section>
  );
}