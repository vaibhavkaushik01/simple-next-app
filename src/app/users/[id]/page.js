'use client';
import { useEffect ,useState } from 'react';
import { useRouter } from "next/navigation";

const User = ({ params }) => {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [id, setId] = useState(null);
    
    useEffect(() => {
      const fetchUser = async ()=>{
        const useriddata = await params;
        const {id} = await useriddata;
        const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const user = await data.json();
        setUser(user);
      }
      fetchUser();
    },[]);

    const updateUser = async (id) => {
       const data = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ name, email }),
       });
       const updatedUser = await data.json();
       setUser(updatedUser);
    }

    const deleteUser = async (id) => {
        await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: 'DELETE' });
        router.push('/users');
    }
   
  if (!user) {
    return <div>Loading...</div>;
  }
  return (
    <div className='flex justify-center items-center h-screen'>
      <div className='border-2 p-3.5 h-96 w-1/2 flex flex-col items-center gap-3.5'>
        <h1>User {user.name} </h1>
        <p>Email: {user.email}</p>
        <div className='flex gap-56 pt-14'>
          <div>
            <form  className='flex flex-col gap-3.5' onSubmit={(e)=>{
              e.preventDefault();
              updateUser(user.id);
            }}>
              <input type="text" className="border text-amber-50 rounded" placeholder={user.name} value={name} onChange={(e) => setName(e.target.value)} />
              <input type="email" className="border rounded text-amber-50" placeholder={user.email} value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit" className='p-2 bg-blue-500 rounded'>Update</button>
            </form>
          </div>
          <div>
            <button className='p-2 bg-red-500 rounded' onClick={()=>{
              deleteUser(user.id);
            }}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default User;
