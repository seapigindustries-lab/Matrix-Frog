import { useState, useEffect, useCallback } from 'react'
import type { Task, Quadrant } from '../types'

const STORAGE_KEY = 'matrix-frog-tasks'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = useCallback((title: string, quadrant: Quadrant) => {
    setTasks(prev => [...prev, {
      id: crypto.randomUUID(),
      title,
      quadrant,
      isFrog: false,
      completed: false,
      createdAt: Date.now(),
    }])
  }, [])

  const toggleComplete = useCallback((id: string) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed, completedAt: !t.completed ? Date.now() : undefined } : t
    ))
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }, [])

  const setFrog = useCallback((id: string | null) => {
    setTasks(prev => prev.map(t => ({ ...t, isFrog: t.id === id })))
  }, [])

  const getFrogTask = useCallback(() => {
    return tasks.find(t => t.isFrog) ?? null
  }, [tasks])

  const getTasksByQuadrant = useCallback((quadrant: Quadrant) => {
    return tasks.filter(t => t.quadrant === quadrant && !t.completed)
  }, [tasks])

  return { tasks, addTask, toggleComplete, deleteTask, setFrog, getFrogTask, getTasksByQuadrant }
}
