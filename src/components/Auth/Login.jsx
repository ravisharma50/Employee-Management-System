import React, { useState } from "react";

const Login = ({handleLogin}) => {
  // console.log(handleLogin);
  
  const [Email, setEmail] = useState('')
  const [Password, setPassword] = useState('')
  
  const HandleSubmit = (e)=>{
     e.preventDefault()
     handleLogin(Email,Password)
     setEmail("")
     setPassword("")
     
  }
  return (
    <div className="h-screen w-screen bg-black text-white flex justify-center items-center">
    <div className=" border-2 border-emerald-500 p-25 rounded-xl">
      <form 
      onSubmit={(e)=>{
           HandleSubmit(e)
      }}
      className="flex justify-center items-center flex-col">
        <input
        value ={Email}
         onChange={(e)=>{
          setEmail(e.target.value)
        }}
         required className=" border-2 border-emerald-500 rounded-full outline-none font-semibold px-5 text-xl py-3 placeholder:text-center text-gray-400" type="Email" placeholder="enter your email" />
        <input
          value={Password}
        onChange={(e)=>{
          setPassword(e.target.value)
        }}
         required className="border-2 border-emerald-500 rounded-full outline-none font-semibold px-5 text-xl mt-3 py-3 placeholder:text-center text-gray-400" type="password" placeholder="enter your password" />
        <button className=" mt-7 text-lg text-center border-none outline-none text-white font-semibold bg-emerald-500 px-28 py-2 rounded-full">Log in</button>
      </form>
      </div>
    </div>
  );
};

export default Login;
