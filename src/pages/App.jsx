import React from 'react'
import KanbanBoard from '../components/KanbanBoard'

export default function App(){
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Kanban Board</h1>
      <KanbanBoard/>
    </div>
  )
}