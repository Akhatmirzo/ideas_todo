"use client"

import type { Idea } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Trash2, CheckCircle2, Star } from "lucide-react" // Added Star icon
import { cn } from "@/lib/utils"

interface IdeaListProps {
  ideas: Idea[]
  selectedIdeaId: string | null
  onSelectIdea: (ideaId: string) => void
  onDeleteIdea: (ideaId: string) => void
  onTogglePrimary: (ideaId: string) => void // Added onTogglePrimary prop
}

export function IdeaList({ ideas, selectedIdeaId, onSelectIdea, onDeleteIdea, onTogglePrimary }: IdeaListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {ideas.length === 0 ? (
        <div className="text-center py-12 px-4">
          <p className="text-sm text-muted-foreground">Hali g'oyalar yo'q. Yangi g'oya yarating!</p>
        </div>
      ) : (
        ideas.map((idea) => {
          const completedTasks = idea.tasks.filter((t) => t.completed).length
          const totalTasks = idea.tasks.length

          return (
            <div
              key={idea.id}
              className={cn(
                "group relative rounded-lg border p-4 cursor-pointer transition-all hover:border-primary/50",
                selectedIdeaId === idea.id ? "bg-primary/10 border-primary" : "bg-card border-border hover:bg-accent/5",
                idea.isPrimary && "border-accent bg-accent/10", // Highlight primary ideas
              )}
              onClick={() => onSelectIdea(idea.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-foreground truncate">{idea.title}</h3>
                    {idea.isPrimary && <Star className="w-4 h-4 text-accent fill-current flex-shrink-0" />}
                  </div>
                  {totalTasks > 0 && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {completedTasks}/{totalTasks} vazifa
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation()
                      onTogglePrimary(idea.id)
                    }}
                  >
                    <Star
                      className={cn("w-4 h-4", idea.isPrimary ? "fill-current text-accent" : "text-muted-foreground")}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteIdea(idea.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
