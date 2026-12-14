import React, { useState } from 'react'

function FuncObje() {

    const [data, setdata] = useState({
        name: "mitesh",
        counter: 0,
        isImage: true
    })

    return (
        <div>
            <h1>Name : {data.name}</h1>
            <button onClick={() => setdata({ ...data,name: "jay" })}>Chnage name</button>
            <button onClick={() => setdata({ ...data,name: "ketan" })}>Chnage name</button>

            <h1>Count : {data.counter}</h1>
            <button onClick={()=>setdata({...data,counter : data.counter + 1})}>Incment</button>
        </div>
    )
}

export default FuncObje