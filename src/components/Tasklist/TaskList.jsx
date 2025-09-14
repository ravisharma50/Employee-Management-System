import React from 'react'
import NewTask from './NewTask'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    // console.log(data);
    
  return (
    <div id='taskList' className='h-[55%] w-full py-5 overflow-x-auto mt-10 flex items-center justify-start flex-nowrap gap-4'>
     {
        data.tasks.map((e , idx)=>{
         if(e.active){
            return <AcceptTask key={idx} data={e}/>
         }
         if(e.new_task){
            return <NewTask key={idx} data={e}/>
         }
         if(e.completed){
            return <CompleteTask key={idx} data={e}/>
         }
         if(e.failed){
            return <FailedTask key={idx} data={e}/>
         }
        })
     }
      
    </div>
  )
}

export default TaskList
