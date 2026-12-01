import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const initialForm = {
  workerName: "",
  entryTime: "07:00",
  exitTime: "14:00",
  hourlyRate: "8",
  date: ""
};

function calculateWorkedHours(entryTime, exitTime) {
  if (!entryTime || !exitTime) return 0;

  const [entryHour, entryMinute] = entryTime.split(":").map(Number);
  const [exitHour, exitMinute] = exitTime.split(":").map(Number);

  const entryTotalMinutes = entryHour * 60 + entryMinute;
  const exitTotalMinutes = exitHour * 60 + exitMinute;

  if (exitTotalMinutes <= entryTotalMinutes) {
    return -1;
  }

  return (exitTotalMinutes - entryTotalMinutes) / 60;
}

export default function WorkerPayment() {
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

    if (!form.workerName || !form.entryTime || !form.exitTime || !form.hourlyRate) {
      alert("Please complete all worker payment fields.");
      return;
    }

    const hoursWorked = calculateWorkedHours(form.entryTime, form.exitTime);

    if (hoursWorked <= 0) {
      alert("Exit time must be later than entry time.");
      return;
    }

    const hourlyRate = Number(form.hourlyRate);
    const amount = hoursWorked * hourlyRate;

    addTransaction({
      type: "worker",
      description: `Worker payment - ${form.workerName}`,
      workerName: form.workerName,
      entryTime: form.entryTime,
      exitTime: form.exitTime,
      hoursWorked,
      hourlyRate,
      amount,
      date: form.date
    });

    setForm(initialForm);
  }

  const previewHours = calculateWorkedHours(form.entryTime, form.exitTime);
  const previewAmount =
    previewHours > 0 ? previewHours * Number(form.hourlyRate || 0) : 0;

  return (
    <section className="card">
      <h3>Worker Payment</h3>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="workerName"
          placeholder="Worker name"
          value={form.workerName}
          onChange={handleChange}
        />

        <input
          type="time"
          name="entryTime"
          value={form.entryTime}
          onChange={handleChange}
        />

        <input
          type="time"
          name="exitTime"
          value={form.exitTime}
          onChange={handleChange}
        />

        <input
          type="number"
          name="hourlyRate"
          placeholder="Hourly rate (€)"
          value={form.hourlyRate}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <div className="info-box">
          Worked hours:{" "}
          <strong>
            {previewHours > 0 ? previewHours.toFixed(2) : "Invalid time range"}
          </strong>
        </div>

        <div className="info-box">
          Calculated payment: <strong>€{previewAmount.toFixed(2)}</strong>
        </div>

        <button type="submit">Save Worker Payment</button>
      </form>
    </section>
  );
}