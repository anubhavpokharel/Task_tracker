import React from 'react'
import { useState } from 'react'

function TaskForm({ task, onSave, onClose }) {

    const [title, setTitle] = useState(task?.title || '')
    const [date, setDate] = useState(task?.date || '')


    const submit = () => {
        if (!title || !date) return;
        onSave({...task, title, date, status: task?.status || 'Pending'})
        onClose()
    }


  return (
    <div className='fixed inset-0 bg-black/40 flex items-center justify-center'>
        <div className='bg-white p-6 w-80 space-y-4 rounded-lg '>
            <h2 className='font-bold text-lg'>{task ? "Edit" : "Add"}Tasks</h2>
            <input 
            className='border p-2 w-full'
            placeholder='Title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
            <input 
            type='date'
            className='border p-2 w-full'
            value={date}
            onChange={(e) => setDate(e.target.value)}
            />
            <div className='flex justify-end gap-2'>
                <button 
                className='bg-red-800 text-white px-3 py-1 rounded hover:bg-red-900'
                onClick={onClose}>Cancel</button>
                <button
                className='bg-green-700 text-white px-3 py-1 rounded hover:bg-green-700/90' 
                onClick={submit}
                >Save
                </button>
            </div>
        </div>
    </div>
  )
}

export default TaskForm
