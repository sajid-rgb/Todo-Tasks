'use client';

import { useState } from 'react';
import { MAX_TITLE_LENGTH, PRIORITIES } from '@/lib/constants';
import { validateTaskForm } from '@/lib/validation';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const length = title.trim().length;

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validateTaskForm({ title, priority });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    const ok = await onAdd(title.trim(), priority);
    setSubmitting(false);
    if (ok) {
      setTitle('');
      setPriority('');
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="field grow">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          aria-invalid={!!errors.title}
        />
        <div className="hint">
          {errors.title ? <span className="error">{errors.title}</span> : <span />}
          <span className={length > MAX_TITLE_LENGTH ? 'error' : ''}>
            {length}/{MAX_TITLE_LENGTH}
          </span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-invalid={!!errors.priority}
        >
          <option value="">Select…</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p[0].toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>
        {errors.priority && <span className="error">{errors.priority}</span>}
      </div>

      <button type="submit" className="primary" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add task'}
      </button>
    </form>
  );
}
