import { useState } from 'react'
import type { Quadrant as QuadrantType } from '../types'
import type { Task } from '../types'
import TaskCard from './TaskCard'

interface Props {
  title: string
  quadrant: QuadrantType
  color: string
  tasks: Task[]
  onAddTask: (title: string, quadrant: QuadrantType) => void
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
  onSetFrog: (id: string | null) => void
}

export default function Quadrant({
  title,
  quadrant,
  color,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSetFrog,
}: Props) {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    onAddTask(input.trim(), quadrant)
    setInput('')
  }

  return (
    <div className={`flex flex-col rounded-xl border-l-4 ${color} bg-white/80 backdrop-blur-sm p-3 min-h-0`}>
      <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>

      <form onSubmit={handleSubmit} className="flex gap-1 mb-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add task..."
          className="flex-1 text-sm px-2 py-1.5 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-frog-400 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-3 py-1.5 bg-frog-600 text-white text-sm rounded-lg hover:bg-frog-700 transition-colors"
        >
          +
        </button>
      </form>

      <div className="flex flex-col gap-1.5 overflow-auto">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
            onSetFrog={() => onSetFrog(task.isFrog ? null : task.id)}
          />
        ))}
      </div>
    </div>
  )
}
