import React from 'react';
import './App.css';

import {useRef, useEffect} from 'react'

function App() {
  const ref = useRef(null)



  useEffect(() => {
      if (ref.current) {
        //@ts-ignore
    ref.current.focus()
  }
  }, [])

  return (
    <div className='App'>
      <input placeholder='Name' type="text" ref={ref}/>
    </div>
  )
    
}

export default App;
