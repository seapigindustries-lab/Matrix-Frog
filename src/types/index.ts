export type Quadrant = 'urgent-important' | 'not-urgent-important' | 'urgent-not-important' | 'not-urgent-not-important'

export interface Task {
  id: string
  title: string
  description?: string
  quadrant: Quadrant
  isFrog: boolean
  completed: boolean
  createdAt: number
  completedAt?: number
}

export interface DailyFocus {
  date: string
  frogTaskId: string | null
  completedTaskIds: string[]
}
