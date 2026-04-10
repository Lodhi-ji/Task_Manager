import { Router } from 'express';
import { getAll, create, update, remove } from '../store/taskStore.js';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json(getAll());
});

router.post('/', (req, res) => {
  const { title } = req.body ?? {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const task = create(title.trim());
  res.status(201).json(task);
});

router.patch('/:id', (req, res) => {
  const { completed, title } = req.body ?? {};
  const patch = {};
  if (completed !== undefined) patch.completed = completed;
  if (title !== undefined) patch.title = title;
  const task = update(req.params.id, patch);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.status(200).json(task);
});

router.delete('/:id', (req, res) => {
  const deleted = remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.status(204).send();
});

export default router;
