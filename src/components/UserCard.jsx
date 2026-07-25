import React from 'react'

function UserCard({name,role,email,loctaion}) {
  return (
    <div className='bg-white rounded-lg shadow-lg p-8 w-80 text-center'>
   <h2 className='text-2xl font-bold text-gray-800 '>
   {name}
   </h2>
   <p className='text-blue-600 font-medium mt-4'>
    {role}
   </p>

   <p className='text-gray-600 font-medium mt-4'>
    {email}
   </p>

     <p className='text-gray-600 font-medium mt-4'>
    {loctaion}
   </p>

   <button className='mt-4 bg-blue-600 hover:bg-blue-800 text-white px-5 py-2 rounded-lg cursor-pointer'>
 View Profile 
   </button>
    </div>
  );
}

export default UserCard