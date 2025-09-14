import React from "react";

const AcceptTask = ({data}) => {
  console.log();
  
  return (
    <div className=" flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl">
      <div className="p-5 flex  justify-between">
        <h3 className=" text-sm font-semibold px-3 py-1 bg-red-600 rounded-md">
          {data.category}
        </h3>
        <h4 className=" text-sm font-semibold">{data.date}</h4>
      </div>
      <div className="px-4">
        <h1 className=" text-2xl font-semibold mt-2">{data.title}</h1>
        <p className=" text-lg ">
         {data.description}
        </p>
        <div className="flex justify-between mt-4 gap-3">
            <button className="bg-green-600 px-5 py-1 text-sm rounded-md">Mark as Failed</button>
            <button className="bg-red-600 px-5 py-1 text-sm rounded-md">Mark as Complete</button>
        </div>
      </div>
    </div>
  );
};

export default AcceptTask;
