import React from 'react'
import { Link } from 'react-router-dom';

function Home({user , error}) {
  return(

    <div>
      <div>
        {error && <p className='text-red-500 mb-4'>{error}</p>}
        {user ? (
        <div>
          <h1 className='text-2xl font-bold mb-4 text-gray-800 '>Welcome, {user.name}!</h1>
          <p className='text-gray-600'>Your email: {user.email}</p>
        </div>
          
        ) : (
          <div>

          <h2 className='text-2xl'>Please login or register.</h2>
          <div>
              <Link to="/login" className='text-blue-500 hover:underline'>Login</Link>
              <Link to="/register" className='text-blue-500 hover:underline ml-4'>Register</Link>
          </div>
          </div>
        ) }
      </div>
    </div>
  )
}

export default Home