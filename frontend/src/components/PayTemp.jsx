import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const initialForm = {
  description: "",
  amount: "",
  reference: "",
  method: "",
  date: ""
};

export default function PayInForm() {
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
      type: "payin",
      description: form.description,
      amount: Number(form.amount),
      reference: form.reference,
      method: form.method,
      date: form.date
    });

    setForm(initialForm);
  }

  return (
    <section className="card">
      <h3>Pay-In Form</h3>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="description"
          placeholder="Description (e.g. Room payment)"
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
          type="text"
          name="reference"
          placeholder="Room / Reference"
          value={form.reference}
          onChange={handleChange}
        />

        <select name="method" value={form.method} onChange={handleChange}>
          <option value="">Select payment method</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="bank">Bank transfer</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <button type="submit">Add Pay-In</button>
      </form>
    </section>
  );
}