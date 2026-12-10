import {useState,useEffect} from 'react'

export default function App(){
  const [health,setHealth]=useState(null);
  const [error,setError]=useState(null);

  useEffect(()=>{
    fetch('/api/health')
    .then((res)=>res.json())
    .then(setHealth)
    .catch((err)=>
      setError(err.message)
    )
  },[])

  return(
    <div>
      <h1>URL SHORTENER</h1>
      {error && <p>Error: {error}</p>}
      {health?<pre>{JSON.stringify(health,null,2)}</pre> : !error && <p>Checling server....</p>}
    </div>
  )
}