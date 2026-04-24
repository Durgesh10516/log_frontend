import React, { useState } from 'react'

import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Ragister = ({setUser}) => {
    const [form, setform] = useState({
      name: "",
        email: "",
        password: "",

    });

    
    const [error, seterror] = useState("");
    const navigate = useNavigate();

    const handleSubbmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("login1-euz4jlc4r-durgeshgupta10516-2323s-projects.vercel.app/api/auth/register", form);
            setUser(res.data.user);
            navigate('/');
        }catch (error) {
            seterror("Ragistration failed. Please try again.");
        }
    }

    return (
    <div className='min-h-screen flex items-center justify-center bg-gray-400 '>

        <form className='bg-white p-6 rounded shadow-md ' onSubmit={handleSubbmit}>

            <h2 className='text-xl mb-4'>Ragister</h2>
            {error && <p className='text-red-500 mb-4'>{error}</p>}

            
            <input
                type="text"
                placeholder='name'
                className='border p-2 w-full mb-3 '
                value={form.name}
                onChange={(e) => setform({ ...form, name: e.target.value })} />


            <input
                type="email"
                placeholder='email'
                className='border p-2 w-full mb-3 '
                value={form.email}
                onChange={(e) => setform({ ...form, email: e.target.value })} />


            <input
                type="password"
                placeholder='password'
                className='border p-2 w-full mb-3'
                value={form.password}
                onChange={(e) => setform({ ...form, password: e.target.value })} />

            <button className='bg-blue-500 text-white px-4 py-2 rounded'>Register</button>

        </form>
    </div>

    )
}

export default Ragister