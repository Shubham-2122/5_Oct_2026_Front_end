import React, { createContext, useState } from 'react'
import ChildD from './ChildD'
import ChildB from './ChildB'
import ChildC from './ChildC'

// 1) create context
export const data = createContext()

function ChildA() {

    const [name,setname] = useState("sujal")
    const [count,setcount] = useState(0)

  return (
    <div>
        <h1>hello ChildA</h1>
        <data.Provider value={{name,setname,count,setcount}} >
            <ChildB />
            <ChildC />
            <ChildD />
        </data.Provider>
    </div>
  )
}

export default ChildA