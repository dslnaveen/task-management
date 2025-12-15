import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { getUsers, getTasks, saveTasks } from '../utils/storage';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');

  const users = getUsers();

  const submit = e => {
    e.preventDefault();
    const tasks = getTasks();

    tasks.push({
      id: uuid(),
      title,
      assigneeId: Number(assignee),
      status: 'Pending'
    });

    saveTasks(tasks);
    alert('Task Created');
  };

  return (
    <form onSubmit={submit}>
      <h3>Create Task</h3>
      <input placeholder="Task Title" onChange={e => setTitle(e.target.value)} />
      <select onChange={e => setAssignee(e.target.value)}>
        <option>Select User</option>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
      <button>Add Task</button>
    </form>
  );
};

export default TaskForm;
