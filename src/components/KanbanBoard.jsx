import React, { useState, useEffect } from 'react'

const columns = ['ASSIGNED','INACTIVE','PROCESSED','COMPLETED']

export default function KanbanBoard(){
  const [tasks,setTasks]=useState([])

  useEffect(()=>{
    fetch('http://localhost:5200/api/v1/task?page=1&limit=50')
      .then(res=>res.json())
      .then(data=>setTasks(data.tasks || []))
  },[])

  return (
    <div className="grid grid-cols-4 gap-4">
      {columns.map(col=>(
        <div key={col} className="bg-white rounded shadow p-3">
          <h2 className="font-bold text-lg mb-3">{col}</h2>
          {tasks.filter(t=>t.status===col).map(t=>(
            <div key={t._id} className="bg-gray-100 p-2 rounded mb-2 border">
              <p className="font-semibold">{t.title}</p>
              <p className="text-sm">{t.description}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}