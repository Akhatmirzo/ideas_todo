"use client"

import { useState } from "react"
import type { Task } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Star, Trash2, Edit2, Check, X, LinkIcon, ChevronUp, ChevronDown } from "lucide-react" // Added ChevronUp and ChevronDown
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

interface TaskItemProps {
  task: Task
  onToggleComplete: (taskId: string) => void
  onTogglePrimary: (taskId: string) => void
  onUpdate: (taskId: string, updates: Partial<Task>) => void
  onDelete: (taskId: string) => void
  onMove: (taskId: string, direction: "up" | "down") => void // Added onMove prop
  canMoveUp: boolean // Added canMoveUp prop
  canMoveDown: boolean // Added canMoveDown prop
}

export function TaskItem({
  task,
  onToggleComplete,
  onTogglePrimary,
  onUpdate,
  onDelete,
  onMove,
  canMoveUp,
  canMoveDown,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false)
  const [completionUrl, setCompletionUrl] = useState(task.url || "")

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, { title: editTitle })
      setIsEditing(false)
    }
  }

  const handleCancelEdit = () => {
    setEditTitle(task.title)
    setIsEditing(false)
  }

  const handleToggleComplete = () => {
    if (!task.completed) {
      setIsCompleteDialogOpen(true)
    } else {
      onToggleComplete(task.id)
    }
  }

  const handleConfirmComplete = () => {
    onUpdate(task.id, { url: completionUrl })
    onToggleComplete(task.id)
    setIsCompleteDialogOpen(false)
    setCompletionUrl("")
  }

  return (
    <>
      <div
        className={cn(
          "group flex items-center gap-3 p-4 rounded-lg border transition-all",
          task.isPrimary && "border-accent bg-accent/5",
          task.completed && "opacity-60",
          !task.isPrimary && !task.completed && "border-border bg-card hover:border-primary/30",
        )}
      >
        <Checkbox checked={task.completed} onCheckedChange={handleToggleComplete} className="mt-0.5" />

        {isEditing ? (
          <div className="flex-1 flex items-center gap-2">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveEdit()
                if (e.key === "Escape") handleCancelEdit()
              }}
              className="flex-1"
              autoFocus
            />
            <Button size="icon" variant="ghost" onClick={handleSaveEdit}>
              <Check className="w-4 h-4 text-green-600" />
            </Button>
            <Button size="icon" variant="ghost" onClick={handleCancelEdit}>
              <X className="w-4 h-4 text-destructive" />
            </Button>
          </div>
        ) : (
          <div className="flex-1 min-w-0">
            <p className={cn("text-foreground", task.completed && "line-through text-muted-foreground")}>
              {task.title}
            </p>
            {task.url && (
              <a
                href={task.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1 mt-1"
                onClick={(e) => e.stopPropagation()}
              >
                <LinkIcon className="w-3 h-3" />
                {task.url}
              </a>
            )}
          </div>
        )}

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onMove(task.id, "up")}
            disabled={!canMoveUp}
            className="h-8 w-8"
          >
            <ChevronUp className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onMove(task.id, "down")}
            disabled={!canMoveDown}
            className="h-8 w-8"
          >
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onTogglePrimary(task.id)}
            className={cn(task.isPrimary && "text-accent", "h-8 w-8")}
          >
            <Star className={cn("w-4 h-4", task.isPrimary && "fill-current")} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsEditing(true)}
            disabled={task.completed}
            className="h-8 w-8"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => onDelete(task.id)} className="h-8 w-8">
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </div>

      <Dialog open={isCompleteDialogOpen} onOpenChange={setIsCompleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Vazifani bajarildi deb belgilash</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">Ixtiyoriy: Vazifa bilan bog'liq URL manzilini qoldiring</p>
            <Input
              placeholder="https://example.com"
              value={completionUrl}
              onChange={(e) => setCompletionUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleConfirmComplete()
              }}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCompleteDialogOpen(false)}>
              Bekor qilish
            </Button>
            <Button onClick={handleConfirmComplete}>Bajarildi</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
