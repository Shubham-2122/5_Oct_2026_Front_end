import React, { useContext } from 'react'
import { data } from './ChildA'

function ChildD() {

    const {name,setname} = useContext(data)

  return (
    <div>
        <h1>hello ChildD</h1>
        <h1>name D : {name} </h1>
        <button onClick={()=>setname("ketan")}>Change Name</button>
    </div>
  )
}

export default ChildD