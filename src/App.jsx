import React, { use, useEffect, useState } from 'react'
import { getTasks, saveTasks } from './services/tasksServices.js'
import './App.css'
import SearchBar from './components/SearchBar.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import useDebounce from './hooks/useDebounce.js'
import TaskList from './components/TaskList.jsx'
import TaskItem from './components/TaskItem.jsx'

function App() {


  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('date')
  const [search, setSearch] = useState('')

  const debouncedSearch = useDebounce(search)

  useEffect(() => setTasks(getTasks()), [])
  useEffect(() => saveTasks(tasks), [tasks])
  // delete task
  const handleDelete = (task) => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id))
  }


  


  // add or update task
  const saveTask = (task) => {
    setTasks((prev) =>
      task.id
        ? prev.map((t) => (t.id === task.id ? task : t))
        :[...prev, {...task, id: Date.now() }]
    )
  }
  



  // filtering, serching, sorting
  const filtered = tasks
  .filter((t) =>
    filter === 'All' ? true : t.status === filter
  )

  .filter((t) =>
      t.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

  .sort ((a, b) =>
    sort === 'date'
      ? new Date(a.date) - new Date(b.date)
      : a.title.localeCompare(b.title) 
  )

  return (
    <div className=' min-h-screen bg-blue-300 mx-auto p-6 space-y-4'>
      <div className='bg-white p-6 rounded-3xl'>
        <h1 className='text-black text-3xl text-bold font-bold'>Task Tracker </h1>
        <p className='py-2'>Organize and manage your tasks efficently</p>
      </div>

      <div className='bg-white p-6 rounded-3xl space-y-4'>
        {/* components here  */}
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar {...{ filter, setFilter, sort, setSort}}/>


        <button
        className='bg-blue-500 text-white px-4 py-1 rounded-lg w-25 hover:bg-blue-500/80'
        onClick={() => setShowForm(true)}
        >
          Add Task
        </button>


        <TaskList
        tasks={filtered}
        onEdit={(t) => {setEditTask(t); setShowForm(true)}}
        onDelete={handleDelete}
        onToggle={(t) => 
          saveTask({...t, status: t.status === "Done" ? "Pending" : "Done"})}
        />



        {(showForm || editTask) && (
          <TaskForm
          task={editTask}
          onSave={saveTask}
          onClose={() => {setShowForm(false); setEditTask(null)}}
          />
        )}
      </div>
    </div>
  )
}

export default App
