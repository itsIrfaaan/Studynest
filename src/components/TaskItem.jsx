const priorityStyle = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-emerald-100 text-emerald-700",
};

const TaskItem = ({ task, onToggle, onDelete }) => {
  const due = new Date(task.dueDate + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdue = !task.done && due < today;

  return (
    <li className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)}
        className="mt-1 h-4 w-4 accent-indigo-600" aria-label={`Mark ${task.title} done`} />
      <div className="min-w-0 flex-1">
        <p className={`font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-900"}`}>{task.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700">{task.subject}</span>
          <span className={`rounded-full px-2 py-0.5 ${priorityStyle[task.priority]}`}>{task.priority}</span>
          <span className={overdue ? "font-medium text-red-600" : "text-slate-500"}>
            {overdue ? "Overdue · " : "Due "}{due.toLocaleDateString()}
          </span>
          <span className="text-slate-500">· {task.hours}h</span>
        </div>
        {task.notes && <p className="mt-2 text-sm text-slate-600">{task.notes}</p>}
      </div>
      <button onClick={() => onDelete(task.id)} className="text-sm text-slate-400 hover:text-red-600" aria-label="Delete task">
        ✕
      </button>
    </li>
  );
};

export default TaskItem;
