import { useContext, useEffect } from 'react';
import { AuthContext } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import TaskForm from './components/TaskForm';
import { initData, getTasks } from './utils/storage';

function App() {
  const { user } = useContext(AuthContext);

  useEffect(() => initData(), []);

  if (!user) return <LoginForm />;

  if (user.role === 'admin') {
    return (
      <>
        <h1>Admin Dashboard</h1>
        <TaskForm />
      </>
    );
  }

  const tasks = getTasks().filter(t => t.assigneeId === user.userId);

  return (
    <>
      <h1>User Dashboard</h1>
      {tasks.map(t => (
        <div key={t.id}>{t.title} – {t.status}</div>
      ))}
    </>
  );
}

export default App;
