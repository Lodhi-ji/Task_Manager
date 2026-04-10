export default function TaskItem({ task, onToggle, onDelete }) {
  const date = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });

  return (
    <li className={`task-item${task.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="task-body">
        <div className="task-title">{task.title}</div>
        <div className="task-meta">{date}</div>
      </div>
      {task.completed && (
        <span className="task-badge done">Done</span>
      )}
      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.title}"`}
      >
        Remove
      </button>
    </li>
  );
}
