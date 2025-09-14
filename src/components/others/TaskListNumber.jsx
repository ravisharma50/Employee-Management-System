import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex justify-between items-center mt-10 gap-5 '>
      <div className=' w-[40%] bg-red-400 px-9 py-6 rounded-xl'>
        <h2 className='text-3xl font-medium'>{data.taskNumber.new_task}</h2>
        <h3 className=' text-xl font-semibold'>New Task</h3>
      </div>
      <div className=' w-[40%] bg-yellow-400 px-9 py-6 rounded-xl'>
        <h2 className='text-3xl font-medium'>{data.taskNumber.completed}</h2>
        <h3 className=' text-xl font-semibold'>Complete Task</h3>
      </div>
      <div className=' w-[40%] bg-blue-400 px-9 py-6 rounded-xl'>
        <h2 className='text-3xl font-medium'>0{data.taskNumber.new_task}</h2>
        <h3 className=' text-xl font-semibold'>Accepted Task</h3>
      </div>
      <div className=' w-[40%] bg-green-400 px-9 py-6 rounded-xl'>
        <h2 className='text-3xl font-medium'>{data.taskNumber.failed}</h2>
        <h3 className=' text-xl font-semibold'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumber
