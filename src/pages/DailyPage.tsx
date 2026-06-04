import { useTasks } from '../hooks/useTasks'
import TaskCard from '../components/TaskCard'

export default function DailyPage() {
  const { tasks, toggleComplete, deleteTask, setFrog, getFrogTask } = useTasks()
  const frogTask = getFrogTask()
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="text-center">
        <h2 className="text-xl font-bold text-frog-800">{today}</h2>
        <p className="text-sm text-gray-500">Today's Focus</p>
      </div>

      {frogTask ? (
        <div className="bg-frog-100 border-2 border-frog-500 rounded-xl p-4 text-center">
          <span className="text-4xl block mb-2">🐸</span>
          <p className="text-sm text-frog-700 font-medium mb-1">EAT THIS FROG</p>
          <p className="text-lg font-bold text-frog-900">{frogTask.title}</p>
          <button
            onClick={() => toggleComplete(frogTask.id)}
            className={`mt-3 px-6 py-2 rounded-lg font-semibold text-white transition-colors ${
              frogTask.completed
                ? 'bg-gray-400'
                : 'bg-frog-600 hover:bg-frog-700'
            }`}
          >
            {frogTask.completed ? 'Done! ✓' : 'Mark Complete'}
          </button>
        </div>
      ) : (
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
          <span className="text-4xl block mb-2">🐸</span>
          <p className="text-sm text-gray-500">
            No frog set yet. Go to the Matrix and tap 🐸 on a task to make it today's frog.
          </p>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-2">All Tasks</h3>
        <div className="flex flex-col gap-1.5">
          {tasks.filter(t => !t.completed).map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={() => toggleComplete(task.id)}
              onDelete={() => deleteTask(task.id)}
              onSetFrog={() => setFrog(task.isFrog ? null : task.id)}
            />
          ))}
          {tasks.filter(t => !t.completed).length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">No tasks yet. Add some in the Matrix!</p>
          )}
        </div>
      </div>

      {tasks.some(t => t.completed) && (
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Completed</h3>
          <div className="flex flex-col gap-1.5">
            {tasks.filter(t => t.completed).map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={() => toggleComplete(task.id)}
                onDelete={() => deleteTask(task.id)}
                onSetFrog={() => setFrog(task.isFrog ? null : task.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
