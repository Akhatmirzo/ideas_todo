"use client"

import { useState } from "react"
import type { Idea, Task } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"
import { TaskItem } from "@/components/task-item"

interface IdeaDetailProps {
  idea: Idea
  onUpdateIdea: (idea: Idea) => void
}

export function IdeaDetail({ idea, onUpdateIdea }: IdeaDetailProps) {
  const [newTaskTitle, setNewTaskTitle] = useState("")

  const addTask = () => {
    if (!newTaskTitle.trim()) return

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      isPrimary: false,
      createdAt: Date.now(),
    }

    onUpdateIdea({
      ...idea,
      tasks: [...idea.tasks, newTask],
    })

    setNewTaskTitle("")
  }

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    onUpdateIdea({
      ...idea,
      tasks: idea.tasks.map((task) => (task.id === taskId ? { ...task, ...updates } : task)),
    })
  }

  const deleteTask = (taskId: string) => {
    onUpdateIdea({
      ...idea,
      tasks: idea.tasks.filter((task) => task.id !== taskId),
    })
  }

  const togglePrimary = (taskId: string) => {
    onUpdateIdea({
      ...idea,
      tasks: idea.tasks.map((task) => (task.id === taskId ? { ...task, isPrimary: !task.isPrimary } : task)),
    })
  }

  const toggleComplete = (taskId: string) => {
    const task = idea.tasks.find((t) => t.id === taskId)
    if (!task) return

    updateTask(taskId, { completed: !task.completed })
  }

  const moveTask = (taskId: string, direction: "up" | "down") => {
    const currentIndex = idea.tasks.findIndex((t) => t.id === taskId)
    if (currentIndex === -1) return

    const newTasks = [...idea.tasks]
    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1

    if (targetIndex < 0 || targetIndex >= newTasks.length) return // Swap tasks
    ;[newTasks[currentIndex], newTasks[targetIndex]] = [newTasks[targetIndex], newTasks[currentIndex]]

    onUpdateIdea({
      ...idea,
      tasks: newTasks,
    })
  }

  // Tasks now display in the order they are stored in the array

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border p-4 md:p-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{idea.title}</h2>
        <p className="text-sm text-muted-foreground">
          {idea.tasks.length} vazifa • {idea.tasks.filter((t) => t.completed).length} bajarildi
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Yangi vazifa qo'shish..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTask()
                }
              }}
              className="flex-1"
            />
            <Button onClick={addTask} size="icon">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-2">
            {idea.tasks.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Hali vazifalar yo'q. Birinchi vazifani qo'shing!</p>
              </div>
            ) : (
              idea.tasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={toggleComplete}
                  onTogglePrimary={togglePrimary}
                  onUpdate={updateTask}
                  onDelete={deleteTask}
                  onMove={moveTask}
                  canMoveUp={index > 0}
                  canMoveDown={index < idea.tasks.length - 1}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
