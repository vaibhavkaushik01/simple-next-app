import React from 'react'
import Link from 'next/link';

const Users = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await data.json();
  return (
    <div>
        <h1 className='text-center text-3xl mb-3'>Users</h1>
        <div className='flex flex-wrap justify-center'>
        {users.map((user)=>{
            return (
                <div key={user.id} className='gap-4 m-4 p-4 border border-gray-300 rounded w-1/3 flex flex-col items-center'>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <button className='p-2 bg-blue-500 rounded'>
                        <Link href={`/users/${user.id}`}>View User</Link>
                    </button>
                </div>
            )
        })}
        </div>
    </div>
  )
}

export default Users;
