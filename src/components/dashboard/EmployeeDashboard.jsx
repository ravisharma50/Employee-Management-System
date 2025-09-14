import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../Tasklist/TaskList'

const EmployeeDashboard = (props) => {
  // console.log(data);
  
  return (
    <div className=' h-screen p-10 bg-[#1c1c1c]'>
      <Header changeUser={props.changeUser} data = {props.data}/>
      <TaskListNumber data = {props.data}/>
      <TaskList data = {props.data}/>
    </div>
  )
}

export default EmployeeDashboard
