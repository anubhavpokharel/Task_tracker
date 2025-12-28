import React from 'react'
import TaskItem from './TaskItem.jsx'

function TaskList(props) {
  return (
    <div className='space-y-3'>
      {props.tasks.map((task) => (
        <TaskItem key={task.id} {...props} task={task} />
      ))}
    </div>
  )
}

export default TaskList
