import { v4 as uuidv4 } from 'uuid';

const tasks = new Map();

export function getAll() {
  return Array.from(tasks.values());
}

export function getById(id) {
  return tasks.get(id);
}

export function create(title) {
  const task = {
    id: uuidv4(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.set(task.id, task);
  return task;
}

export function update(id, patch) {
  const task = tasks.get(id);
  if (!task) return null;
  const updated = { ...task, ...patch };
  tasks.set(id, updated);
  return updated;
}

export function remove(id) {
  return tasks.delete(id);
}

export function clear() {
  tasks.clear();
}
