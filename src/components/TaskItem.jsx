import React from 'react'

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className='flex justify-between items-center border p-3 rounded'>
      <div>
        <p className='font-semibold'>{task.title}</p>
        <p className='text-sm'>{task.date}</p>
        <span className={`text-xs ${task.status ==='Done' ? 'text-green-500' : 'text-orange-600'}`}>
            {task.status}
        </span>
      </div>

      <div>
        <button onClick={() => onToggle(task)}>✔</button>
        <button onClick={() => onEdit(task)}>✏</button>
        <button onClick={() => onDelete(task)}>🗑</button>
      </div>
    </div>
  )
}

export default TaskItem
