import type { Task } from '../types'

interface Props {
  task: Task
  onToggle: () => void
  onDelete: () => void
  onSetFrog: () => void
}

export default function TaskCard({ task, onToggle, onDelete, onSetFrog }: Props) {
  return (
    <div className={`flex items-start gap-2 p-2 rounded-lg bg-white border ${
      task.isFrog ? 'border-frog-500 ring-2 ring-frog-300' : 'border-gray-200'
    }`}>
      <button
        onClick={onToggle}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          task.completed
            ? 'bg-frog-500 border-frog-500 text-white'
            : 'border-gray-300 hover:border-frog-400'
        }`}
      >
        {task.completed && <span className="text-xs">✓</span>}
      </button>

      <span className={`flex-1 text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        {task.title}
      </span>

      <button
        onClick={onSetFrog}
        title="Mark as frog"
        className={`text-sm flex-shrink-0 transition-opacity ${task.isFrog ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`}
      >
        🐸
      </button>

      <button
        onClick={onDelete}
        className="text-gray-400 hover:text-red-500 text-sm flex-shrink-0 transition-colors"
      >
        ✕
      </button>
    </div>
  )
}
