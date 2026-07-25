import React from 'react'
import { useState } from 'react'

function CounterApp() {
  const [count, setCount] = useState(0)
  const incremnet = () => {
    if (count < 50) {
      setCount((prevCount) => prevCount+1);
    }
  };
   const decremnet = () => {
    if (count > 0) {
      setCount((prevCount) => prevCount-1);
    }
  };
   const reset = () => {
      setCount(0);
  };
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 text-center w-96 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">
          React Counter App
        </h1>
        <p className='text-gray-600 text-sm  mb-6'> Increase ,decrease or reset the counter</p>
       <div className='flex justify-center items-center'>
        <div className='bg-blue-50 border border-blue-200 rounded-lg px-6 py-4 w-20 mb-2 text-center '>
          <h2 className=" text-3xl text-blue-600 font-bold text-center ">
            {count}
          </h2>

        </div>
        </div>


        <p className='text-gray-600 text-sm  mb-6'>Min:0   |   Max:50 </p>
        <div className="flex justify-center gap-4 mb-6">
          <button
          onClick={decremnet}
            className='bg-red-500 hover:bg-red-600 p-2 text-white  rounded-lg cursor-pointer'>
            - Decrement
          </button>
          <button
          onClick={reset}
            className='bg-blue-500 hover:bg-blue-600 p-2 text-white rounded-lg cursor-pointer'>
            Reset
          </button>

          <button
          onClick={incremnet}
            className='bg-green-500 hover:bg-green-600  text-white p-2  rounded-lg cursor-pointer'>
            + Increment
          </button>
        </div>
      </div>
    </div>
  );
}

export default CounterApp