import ErrorAlert from '@/components/ErrorAlert';
import TaskFilters from '@/components/TaskFilters';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import { getTasks } from '@/lib/api';
import { STATUSES } from '@/lib/constants';

// Server Component: runs on the Next.js server and fetches tasks before sending HTML.
// The filter comes from the URL, e.g. /?status=done
export default async function Home({ searchParams }) {
  const { status } = await searchParams;
  const filter = STATUSES.includes(status) ? status : 'all';

  let tasks = [];
  let error = '';
  try {
    tasks = await getTasks(filter);
  } catch (err) {
    error = err.message;
  }

  return (
    <main className="container">
      <h1>Tasks</h1>
      <ErrorAlert message={error} />
      <TaskForm />
      <TaskFilters value={filter} />
      <TaskList tasks={tasks} filter={filter} />
    </main>
  );
}
