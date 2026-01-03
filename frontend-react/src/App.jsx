import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const endpoint = "http://localhost:8000/api/v1/users";

const fecthUser = async() => {
  const response = await fetch(endpoint);
  const data = await response.json();
  console.log(data);
}

  useEffect (() =>{
    fecthUser();
  }, [])

  return (
    <>
    <h1>TESTING FRONT END WEB RUANG KARYA</h1>
    </>
  )
}

export default App
