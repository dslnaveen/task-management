import {useDrop} from 'react-dnd'
import {getTasks, saveTasks} from '../utils/storage'

const UserCard = ({user}) => {
  const [, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: item => {
      const tasks = getTasks()
      const updated = tasks.map(t =>
        t.id === item.id ? {...t, assigneeId: user.id} : t,
      )
      saveTasks(updated)
      alert(`Task assigned to ${user.username}`)
    },
  }))

  return <div ref={drop}>{user.username}</div>
}

export default UserCard
