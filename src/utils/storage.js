export const initData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem(
      'users',
      JSON.stringify([
        { id: 1, username: 'user1' },
        { id: 2, username: 'user2' }
      ])
    );
  }

  if (!localStorage.getItem('tasks')) {
    localStorage.setItem('tasks', JSON.stringify([]));
  }

  if (!localStorage.getItem('credentials')) {
    localStorage.setItem(
      'credentials',
      JSON.stringify([
        { username: 'admin', password: 'admin123', role: 'admin' },
        { username: 'user1', password: 'user123', role: 'user', userId: 1 }
      ])
    );
  }
};

export const getUsers = () => JSON.parse(localStorage.getItem('users'));
export const getTasks = () => JSON.parse(localStorage.getItem('tasks'));
export const saveTasks = tasks =>
  localStorage.setItem('tasks', JSON.stringify(tasks));
