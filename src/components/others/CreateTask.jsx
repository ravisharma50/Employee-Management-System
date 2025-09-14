import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
const [userData, setUserData] = useContext(AuthContext)

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");


  const [newtask, setNewTask] = useState({})

  const submitHandler = (e) => {
    e.preventDefault();
     
    setNewTask({title,description,date,category,active:false,new_task:true,failed:false,completed:false})
    // console.log(new);
    const data = userData
    // console.log(data);
    data.forEach(function(elem){
     if(asignTo == elem.firstName){
     elem.tasks.push(newtask)
     elem.taskNumber.new_task = elem.taskNumber.new_task+1
    //  console.log(elem);
     } 
    })
    setUserData(data)
    console.log(data);
    

    // localStorage.setItem('employees',JSON.stringify(data))
    
    
    setTitle('')
    setCategory('')
    setDate('')
    setDescription('')
    setAsignTo('')
  };
  return (
    <div className="bg-[#1c1c1c] mt-7 rounded">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className=" flex flex-wrap items-start justify-between"
      >
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
            value={title}
            onChange={(e)=>{
               setTitle(e.target.value)
            }}
              className=" text-sm px-2 py-1 w-4/5 bg-transparent rounded-md outline-none border-2 mb-4"
              type="text"
              placeholder="Make a UI Design"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              value={date}
            onChange={(e)=>{
               setDate(e.target.value)
            }}
              className=" text-sm px-2 py-1 w-4/5 bg-transparent rounded-md outline-none border-2 mb-4"
              type="date"
              placeholder="Make a UI Design"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Asign To</h3>
            <input
              value={asignTo}
            onChange={(e)=>{
               setAsignTo(e.target.value)
            }}
              className=" text-sm px-2 py-1 w-4/5 bg-transparent rounded-md outline-none border-2 mb-4"
              type="text"
              placeholder="Employee name"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input 
              value={category}
            onChange={(e)=>{
               setCategory(e.target.value)
            }}
              className=" text-sm px-2 py-1 w-4/5 bg-transparent rounded-md outline-none border-2 mb-4"
              type="text"
              placeholder="Design, dev, etc"
            />
          </div>
        </div>
        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Discription</h3>
          <textarea
           value={description}
            onChange={(e)=>{
               setDescription(e.target.value)
            }}
            className=" w-full h-44 text-sm py-2 px-5 outline-none border-2 rounded bg-transparent"
            name=""
            id=""
            cols="30"
            rows="10"
          ></textarea>
          <button className="text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 px-5 py-3 rounded-md mt-4 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
