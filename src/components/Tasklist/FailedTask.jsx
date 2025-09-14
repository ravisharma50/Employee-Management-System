import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className=' flex-shrink-0 h-full w-[300px] bg-yellow-400 rounded-xl'>
        <div className='p-5 flex  justify-between'>
        <h3 className=' text-sm font-semibold px-3 py-1 bg-red-600 rounded-md'>{data.category}</h3>
        <h4 className=' text-sm font-semibold'>{data.date}</h4>
        </div>
        <div className='px-4'>
            <h1 className=' text-2xl font-semibold mt-2'>{data.title}</h1>
            <p className=' text-lg '>{data.description}</p>
            <div className='mt-2'>
                <button className='w-full text-sm px-5 py-2 font-semibold bg-red-700 rounded-md '>Failed Task</button>
            </div>
        </div>
    </div>
  )
}

export default FailedTask
