import React from 'react'

import { useNavigate } from 'react-router-dom'

const home = () => {
  const navigate=useNavigate();
  function Handler(){
    navigate('/about');
  }
  return (
    <>
  
    <div>home</div>
    <button onClick={Handler}>check out about page</button>
    </>
    
  )
}

export default home