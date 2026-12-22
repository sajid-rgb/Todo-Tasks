'use client';

import { useActionState, useEffect, useState } from 'react';
import { createTaskAction } from '@/app/actions';
import { MAX_TITLE_LENGTH, PRIORITIES } from '@/lib/constants';
import { validateTaskForm } from '@/lib/validation';
import ErrorAlert from './ErrorAlert';

// Client Component: needs the browser for live validation and the character counter.
// Submitting runs the createTaskAction Server Action.
export default function TaskForm() {
  const [state, formAction, pending] = useActionState(createTaskAction, null);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');
  const [errors, setErrors] = useState({});

  // Clear the form after a task is created.
  useEffect(() => {
    if (state?.ok) {
      setTitle('');
      setPriority('');
    }
  }, [state]);

  function handleSubmit(e) {
    const found = validateTaskForm({ title, priority });
    setErrors(found);
    if (Object.keys(found).length > 0) e.preventDefault(); // stop the Server Action
  }

  const length = title.trim().length;

  return (
    <>
      <ErrorAlert message={state?.error} />
      <form className="card form" action={formAction} onSubmit={handleSubmit} noValidate>
        <div className="field grow">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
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
            name="priority"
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

        <button type="submit" className="primary" disabled={pending}>
          {pending ? 'Adding…' : 'Add task'}
        </button>
      </form>
    </>
  );
}
