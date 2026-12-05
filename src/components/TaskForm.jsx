import { useState } from "react";
import FormField from "./FormField";
import { validateTask } from "../utils/validate";

import { SUBJECTS } from "../utils/constants";
const emptyTask = { title: "", subject: "", dueDate: "", hours: "", priority: "Medium", notes: "" };

const TaskForm = ({ onAdd }) => {
  const [task, setTask] = useState(emptyTask);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const next = { ...task, [e.target.name]: e.target.value };
    setTask(next);
    if (submitted) setErrors(validateTask(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateTask(task);
    setErrors(found);
    if (Object.keys(found).length) return;

    onAdd({
      ...task,
      title: task.title.trim(),
      notes: task.notes.trim(),
      hours: Number(task.hours),
      id: crypto.randomUUID(),
      done: false,
      createdAt: Date.now(),
    });
    setTask(emptyTask);
    setErrors({});
    setSubmitted(false);
  };

  const selectClass = (err) =>
    `w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 ${
      err ? "border-red-400 focus:ring-red-200" : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-200"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-slate-900">Add a study task</h2>

      <FormField label="Title" name="title" value={task.title} onChange={handleChange}
        error={errors.title} placeholder="e.g. Revise chapter 4" />

      <FormField label="Subject" name="subject" error={errors.subject}>
        <select id="subject" name="subject" value={task.subject} onChange={handleChange} className={selectClass(errors.subject)}>
          <option value="">Select a subject</option>
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Due date" name="dueDate" type="date" value={task.dueDate}
          onChange={handleChange} error={errors.dueDate} />
        <FormField label="Est. hours" name="hours" type="number" min="0.5" step="0.5" value={task.hours}
          onChange={handleChange} error={errors.hours} placeholder="2" />
      </div>

      <fieldset>
        <legend className="mb-1 text-sm font-medium text-slate-700">Priority</legend>
        <div className="flex gap-4">
          {["Low", "Medium", "High"].map((p) => (
            <label key={p} className="flex items-center gap-1 text-sm text-slate-600">
              <input type="radio" name="priority" value={p} checked={task.priority === p} onChange={handleChange} />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <FormField label={`Notes (optional) — ${task.notes.length}/200`} name="notes" error={errors.notes}>
        <textarea id="notes" name="notes" rows="3" maxLength={200} value={task.notes} onChange={handleChange}
          className={selectClass(false)} placeholder="Anything to remember?" />
      </FormField>

      <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500">
        Add task
      </button>
    </form>
  );
};

export default TaskForm;
