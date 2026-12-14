// Hooks : defined a sapice task 
// useState : 
// const [state,setstate] = useState() 
//  {useState} from react

import React, { useState } from 'react'
import ImageData from './ImageData'

function FuncState() {

    //    defined,chnage_function = ()
    const [name, setname] = useState("jay")
    const [counter, setcounter] = useState(1)
    const [isImage, setisImage] = useState(true)


    const incrment2 = () => {
        setcounter(counter + 2)
    }

    return (
        <div>
            <h1>Hello Name : {name}</h1>
            <button onClick={() => setname("ketan")}>Chnage name</button>
            <button onClick={() => setname("sujal")}>Chnage name 2</button>

            <h1>Counter : {counter}</h1>
            <button onClick={() => setcounter(counter + 1)}>Increment</button>
            <button onClick={() => setcounter(counter - 1)}>decrement</button>
            <button onClick={() => setcounter(0)}>Reset</button>
            <button onClick={incrment2}>Increment by 2</button>

            <br /><br />
            <button onClick={() => setisImage(false)}>Hide</button>
            <button onClick={() => setisImage(true)}>Show</button>
            <button onClick={() => setisImage(!isImage)}>Toggle</button>

            {
                isImage ? <ImageData /> : false
            }

        </div>
    )
}

export default FuncState