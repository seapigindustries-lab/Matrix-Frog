import { useTasks } from '../hooks/useTasks'
import Quadrant from '../components/Quadrant'

const quadrants = [
  { key: 'urgent-important' as const, title: 'Do First', color: 'border-red-400', bg: 'bg-red-50' },
  { key: 'not-urgent-important' as const, title: 'Schedule', color: 'border-blue-400', bg: 'bg-blue-50' },
  { key: 'urgent-not-important' as const, title: 'Delegate', color: 'border-yellow-400', bg: 'bg-yellow-50' },
  { key: 'not-urgent-not-important' as const, title: 'Eliminate', color: 'border-gray-400', bg: 'bg-gray-50' },
]

export default function MatrixPage() {
  const { addTask, toggleComplete, deleteTask, setFrog, getTasksByQuadrant } = useTasks()

  return (
    <div className="grid grid-cols-2 gap-2 p-2 h-full">
      {quadrants.map(q => (
        <Quadrant
          key={q.key}
          title={q.title}
          quadrant={q.key}
          color={q.color}
          tasks={getTasksByQuadrant(q.key)}
          onAddTask={addTask}
          onToggleTask={toggleComplete}
          onDeleteTask={deleteTask}
          onSetFrog={setFrog}
        />
      ))}
    </div>
  )
}
