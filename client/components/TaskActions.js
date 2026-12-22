'use client';

import { useActionState } from 'react';
import { deleteTaskAction, setStatusAction } from '@/app/actions';

// Client Component: the toggle and delete buttons, each submitting a Server Action.
// Shows the API's error message under the buttons if a request fails.
export default function TaskActions({ task }) {
  const [statusState, statusAction, statusPending] = useActionState(setStatusAction, null);
  const [deleteState, deleteAction, deletePending] = useActionState(deleteTaskAction, null);

  const done = task.status === 'done';
  const error = statusState?.error || deleteState?.error;

  return (
    <div className="actions-wrap">
      <div className="actions">
        <form action={statusAction}>
          <input type="hidden" name="id" value={task.id} />
          <input type="hidden" name="status" value={done ? 'todo' : 'done'} />
          <button type="submit" disabled={statusPending}>
            {done ? 'Mark as to do' : 'Mark as done'}
          </button>
        </form>
        <form action={deleteAction}>
          <input type="hidden" name="id" value={task.id} />
          <button type="submit" className="danger" disabled={deletePending}>
            {deletePending ? 'Deleting…' : 'Delete'}
          </button>
        </form>
      </div>
      {error && <span className="error">{error}</span>}
    </div>
  );
}
