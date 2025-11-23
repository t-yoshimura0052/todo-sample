"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2, Edit2, Plus, Check, X } from "lucide-react"

interface Todo {
  id: number
  text: string
  completed: boolean
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "プロジェクトの企画書を作成する", completed: false },
    { id: 2, text: "チームミーティングに参加する", completed: true },
    { id: 3, text: "デザインレビューを完了する", completed: false },
  ])
  const [newTodoText, setNewTodoText] = useState("")
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingText, setEditingText] = useState("")

  const addTodo = () => {
    if (newTodoText.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodoText,
          completed: false,
        },
      ])
      setNewTodoText("")
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const startEditing = (id: number, text: string) => {
    setEditingId(id)
    setEditingText(text)
  }

  const saveEdit = () => {
    if (editingText.trim() && editingId !== null) {
      setTodos(todos.map((todo) => (todo.id === editingId ? { ...todo, text: editingText } : todo)))
      setEditingId(null)
      setEditingText("")
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingText("")
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* 上段: ユーザー情報 */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/user-profile-illustration.png" />
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">田中</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-2xl text-balance">田中 太郎</CardTitle>
                <CardDescription className="text-base">プロジェクトマネージャー</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {completedCount}/{totalCount}
                </div>
                <div className="text-sm text-muted-foreground">完了済み</div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* 中段: TODOリスト */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl text-balance">タスクリスト</CardTitle>
            <CardDescription>進行中のタスクを管理しましょう</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todos.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  <p className="text-lg">タスクがありません</p>
                  <p className="text-sm">下のフォームから新しいタスクを追加してください</p>
                </div>
              ) : (
                todos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent/5"
                  >
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className="h-5 w-5"
                    />
                    {editingId === todo.id ? (
                      <div className="flex flex-1 items-center gap-2">
                        <Input
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit()
                            if (e.key === "Escape") cancelEdit()
                          }}
                          className="flex-1"
                          autoFocus
                        />
                        <Button size="icon" variant="ghost" onClick={saveEdit} className="h-8 w-8">
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={cancelEdit} className="h-8 w-8">
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <>
                        <span
                          className={`flex-1 ${
                            todo.completed ? "text-muted-foreground line-through" : "text-foreground"
                          }`}
                        >
                          {todo.text}
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => startEditing(todo.id, todo.text)}
                          className="h-8 w-8"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteTodo(todo.id)}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* 下段: 登録機能 */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="text-xl text-balance">新しいタスクを追加</CardTitle>
            <CardDescription>タスクの内容を入力して追加ボタンを押してください</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                placeholder="タスクを入力してください..."
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addTodo()
                }}
                className="flex-1"
              />
              <Button onClick={addTodo} className="gap-2">
                <Plus className="h-4 w-4" />
                追加
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
