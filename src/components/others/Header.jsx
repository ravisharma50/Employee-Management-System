import React, { useState } from 'react'

const Header = (props) => {

  
  
  const logOutUser = (()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // console.log(props.changeUser);
    // window.location.reload()
  })
  return (
    <div className='flex items-start justify-between'>
      <h1 className='text-2xl font-semibold'>Hello <br /> <span className='text-5xl font-semibold'>UserName👋</span></h1>
      <button onClick={logOutUser} className=' text-lg px-5 py-2 bg-red-600 rounded-md'>Log out</button>
    </div>
  )
}

export default Header
