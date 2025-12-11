import React from 'react'
import Greeting from './Greetings.jsx'
const App = () => {
  const name = "Sweda";
  const age = 15;
  const isLoggedIn = false;
  return (
    <div>
      <h1 className='text-orange-500 text-3x1'>Hello React!</h1>
      <Greeting name={name} age={age}  />
      <p>{isLoggedIn ? "Hello Logged In User" : "Login First" }</p>
    </div>
  )
}

export default App
