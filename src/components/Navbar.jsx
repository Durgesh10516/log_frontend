import React from 'react'
import { Link  , useNavigate} from 'react-router-dom';
import axios from 'axios';

function Navbar({user , setUser}) {
  const navigate = useNavigate();

    const handleLogout = async () => {
      await axios.post("login1-euz4jlc4r-durgeshgupta10516-2323s-projects.vercel.app/api/auth/logout");
      setUser(null);
      navigate("/");

  };

  return (
    <nav className='bg-gray-800 text-white p-4 flex justify-between items-center'>
      <Link to="/" className='font-bold'>PERN Auth</Link>
      <div>
       
      {user ? (
        <button className='bg-red-500 px-3 py-1 rounded' onClick={handleLogout}> Logout</button>
      ) : (
        <>
        
        <Link to="/login" className='mx-2'>Login</Link>
        <Link to="/register" className='mx-4'>Register</Link>
        </>
      )}

      </div>
    </nav>

  )
}

export default Navbar