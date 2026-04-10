import TaskItem from './TaskItem';

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  const visible = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });

  if (visible.length === 0) {
    return (
      <div className="task-list-container">
        <p className="task-empty">
          {filter === 'all'
            ? 'No tasks yet. Add one above.'
            : filter === 'completed'
            ? 'No completed tasks yet.'
            : 'No pending tasks. All done!'}
        </p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <ul className="task-list">
        {visible.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
