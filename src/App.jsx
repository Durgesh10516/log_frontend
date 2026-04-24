import React from 'react'
import axios from 'axios';
import { useState } from 'react';
import { BrowserRouter as Router , Routes , Route , Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Ragister';
import { useEffect } from 'react';
import Notfound from './components/Notfound';



axios.defaults.withCredentials = true;

function App() {
  const [user , setUser] =useState(null);
  const [error , setError] = useState("");
  const [loading , setLoading] = useState(true);

  useEffect(()=>{
    const fetchUser = async () => {
      try{
        const response = await axios.get("login1-euz4jlc4r-durgeshgupta10516-2323s-projects.vercel.app/api/path/me")
        setUser(res.data);
      }catch(err){
        setUser(null);

       } finally{
          setLoading(false);
        }

      
    }
    fetchUser();
  }, [] );
  
  if(loading){
    return <div>Loading...</div>
  }

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path='/'
         element={<Home user={user} error={error} />} />
        
        <Route path='/login'
         element={user ? <Navigate to="/" /> : <Login setUser={setUser} />} />

        <Route path='/register'
         element={user ? <Navigate to="/" /> : <Register setUser={setUser} />} />


         
        <Route path='*' element={<Notfound />} />
      </Routes>

    </Router>
  )
}
export default App