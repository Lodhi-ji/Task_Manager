import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setValidationError('Task title is required.');
      return;
    }
    onAdd(title.trim());
    setTitle('');
    setValidationError('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} aria-label="Add task">
      <div className="task-form-row">
        <input
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setValidationError(''); }}
          placeholder="Add a new task..."
          autoComplete="off"
        />
        <button type="submit" className="btn-primary">Add</button>
      </div>
      {validationError && <p className="validation-error">{validationError}</p>}
    </form>
  );
}
