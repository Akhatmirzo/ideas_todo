"use client"

import { useState, useEffect } from "react"
import { IdeaList } from "@/components/idea-list"
import { IdeaDetail } from "@/components/idea-detail"
import { Button } from "@/components/ui/button"
import { Plus, Lightbulb, Menu, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export interface Task {
  id: string
  title: string
  completed: boolean
  isPrimary: boolean
  url?: string
  createdAt: number
}

export interface Idea {
  id: string
  title: string
  tasks: Task[]
  createdAt: number
  isPrimary: boolean // Added isPrimary field for ideas
}

export default function HomePage() {
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null)
  const [newIdeaTitle, setNewIdeaTitle] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("ideas")
    if (stored) {
      const parsedIdeas = JSON.parse(stored)
      setIdeas(parsedIdeas)
      if (parsedIdeas.length > 0 && !selectedIdeaId) {
        setSelectedIdeaId(parsedIdeas[0].id)
      }
    }
  }, [])

  useEffect(() => {
    if (ideas.length > 0) {
      localStorage.setItem("ideas", JSON.stringify(ideas))
    }
  }, [ideas])

  const addIdea = () => {
    if (!newIdeaTitle.trim()) return

    const newIdea: Idea = {
      id: Date.now().toString(),
      title: newIdeaTitle,
      tasks: [],
      createdAt: Date.now(),
      isPrimary: false, // Initialize isPrimary as false
    }

    setIdeas([newIdea, ...ideas])
    setSelectedIdeaId(newIdea.id)
    setNewIdeaTitle("")
    setIsDialogOpen(false)
  }

  const deleteIdea = (ideaId: string) => {
    const updatedIdeas = ideas.filter((idea) => idea.id !== ideaId)
    setIdeas(updatedIdeas)

    if (selectedIdeaId === ideaId) {
      setSelectedIdeaId(updatedIdeas.length > 0 ? updatedIdeas[0].id : null)
    }
  }

  const updateIdea = (updatedIdea: Idea) => {
    setIdeas(ideas.map((idea) => (idea.id === updatedIdea.id ? updatedIdea : idea)))
  }

  const toggleIdeaPrimary = (ideaId: string) => {
    setIdeas(ideas.map((idea) => (idea.id === ideaId ? { ...idea, isPrimary: !idea.isPrimary } : idea)))
  }

  const sortedIdeas = [...ideas].sort((a, b) => {
    if (a.isPrimary && !b.isPrimary) return -1
    if (!a.isPrimary && b.isPrimary) return 1
    return b.createdAt - a.createdAt
  })

  const selectedIdea = ideas.find((idea) => idea.id === selectedIdeaId)

  return (
    <div className="flex h-screen bg-background">
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <div
        className={`
          fixed md:relative
          inset-y-0 left-0
          w-80 
          border-r border-border 
          bg-card 
          flex flex-col
          z-40
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">G'oyalarim</h1>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full" size="lg">
                <Plus className="w-4 h-4 mr-2" />
                Yangi g'oya
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Yangi g'oya yaratish</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder="G'oya nomini kiriting..."
                  value={newIdeaTitle}
                  onChange={(e) => setNewIdeaTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      addIdea()
                    }
                  }}
                  autoFocus
                />
                <Button onClick={addIdea} className="w-full">
                  Yaratish
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <IdeaList
          ideas={sortedIdeas}
          selectedIdeaId={selectedIdeaId}
          onSelectIdea={(id) => {
            setSelectedIdeaId(id)
            setIsSidebarOpen(false)
          }}
          onDeleteIdea={deleteIdea}
          onTogglePrimary={toggleIdeaPrimary}
        />
      </div>

      <div className="flex-1 overflow-hidden">
        {selectedIdea ? (
          <IdeaDetail idea={selectedIdea} onUpdateIdea={updateIdea} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-muted mx-auto flex items-center justify-center">
                <Lightbulb className="w-10 h-10 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-foreground">G'oya tanlang</h2>
                <p className="text-muted-foreground">Chap tarafdan g'oya tanlang yoki yangi g'oya yarating</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
