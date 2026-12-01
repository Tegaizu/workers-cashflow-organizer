import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";

export default function ShiftForm() {
  const { shift, saveShift, currentUser } = useAppContext();

  const [form, setForm] = useState({
    date: shift.date || "",
    receptionist: shift.receptionist || "",
    openingCash: shift.openingCash ?? 200,
    actualClosingCash: shift.actualClosingCash || ""
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      receptionist: currentUser?.fullName || ""
    }));
  }, [currentUser]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    saveShift(form);
    alert("Shift saved.");
  }

  return (
    <section className="card">
      <h3>Shift Form</h3>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="receptionist"
          placeholder="Receptionist name"
          value={form.receptionist}
          readOnly
        />

        <input
          type="number"
          name="openingCash"
          placeholder="Opening cash (€)"
          value={form.openingCash}
          onChange={handleChange}
        />

        <input
          type="number"
          name="actualClosingCash"
          placeholder="Actual closing cash (€)"
          value={form.actualClosingCash}
          onChange={handleChange}
        />

        <button type="submit" disabled={!currentUser}>
          Save Shift
        </button>
      </form>
    </section>
  );
}