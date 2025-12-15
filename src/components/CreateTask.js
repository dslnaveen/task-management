import { useState } from 'react';

const CreateTask = () => {
  const [taskName, setTaskName] = useState('');
  const [assignedUser, setAssignedUser] = useState('');

  const handleAddTask = () => {
    if (!taskName || !assignedUser) {
      alert('Please enter task name and select user');
      return;
    }

    const existingTasks =
      JSON.parse(localStorage.getItem('tasks')) || [];

    const newTask = {
      task: taskName,
      user: assignedUser,
      completed: false,
    };

    localStorage.setItem(
      'tasks',
      JSON.stringify([...existingTasks, newTask])
    );

    setTaskName('');
    setAssignedUser('');
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Task name"
        value={taskName}
        onChange={e => setTaskName(e.target.value)}
      />

      <select
        value={assignedUser}
        onChange={e => setAssignedUser(e.target.value)}
      >
        <option value="">Select User</option>
        <option value="user1">user1</option>
        <option value="user2">user2</option>
      </select>

      <button onClick={handleAddTask}>Add</button>
    </div>
  );
};

export default CreateTask;
