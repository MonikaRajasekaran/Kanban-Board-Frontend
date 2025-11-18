"use client";

import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

const statuses = [
  { id: 'assigned', title: 'ASSIGNED', color: 'bg-blue-100' },
  { id: 'inactive', title: 'INACTIVE', color: 'bg-gray-100' },
  { id: 'underprocess', title: 'UNDER PROCESS', color: 'bg-yellow-100' },
  { id: 'completed', title: 'COMPLETED', color: 'bg-green-100' },
];

export default function KanbanBoard() {
  const { tasks, loading, error } = useTasks();
  const [draggedTask, setDraggedTask] = useState(null);

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDrop = async (status) => {
    if (!draggedTask) return;
    
    // Here you would typically make an API call to update the task status
    // For now, we'll just log the update
    console.log(`Moving task ${draggedTask.id} to ${status}`);
    
    // Reset dragged task
    setDraggedTask(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">Loading tasks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Add Task
          </button>
        </div>
      </header>

      <main className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statuses.map((status) => (
            <div 
              key={status.id}
              className="bg-white rounded-lg shadow overflow-hidden"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(status.id)}
            >
              <div className={`${status.color} px-4 py-2`}>
                <h2 className="font-semibold text-gray-800">
                  {status.title} 
                  <span className="ml-2 bg-white text-gray-600 rounded-full px-2 py-1 text-xs">
                    {tasks.filter(task => task.status === status.id).length}
                  </span>
                </h2>
              </div>
              <div className="p-4 space-y-3 min-h-[400px] max-h-[calc(100vh-200px)] overflow-y-auto">
                {tasks
                  .filter((task) => task.status === status.id)
                  .map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={() => handleDragStart(task)}
                      className="border rounded-lg p-3 bg-white shadow-sm hover:shadow-md transition-shadow cursor-move"
                    >
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-gray-900">{task.title}</h3>
                        <span className="text-xs text-gray-500">{task.id}</span>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500">
                        <span className="inline-block h-2 w-2 rounded-full bg-blue-500 mr-2"></span>
                        {task.assignee || 'Unassigned'}
                      </div>
                    </div>
                  ))}
                <div 
                  className="text-center text-gray-400 py-2 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                  onClick={() => console.log(`Add task to ${status.title}`)}
                >
                  + Add Task
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}