// useefcet : function side effect 
// api data show use 
// re-reder data share
// setfucntion , optional parameter

import React, { useEffect, useState } from 'react'

function DemoEffect() {

    const [name,setname] = useState("jay")

    // 1) case no parameter
    // useEffect(()=>{
    //     console.log("outside data")
    //     return(()=>{
    //         console.log("Inside data")
    //     })   
    // })

    // 2) case blank array
    // useEffect(()=>{
    //     console.log("outside data")
    //     return(()=>{
    //         console.log("Inside data")
    //     })   
    // },[])

    // 3) case array state pass
    useEffect(()=>{
        console.log("outside data")
        return(()=>{
            console.log("Inside data")
        })   
    },[name])


  return (
    <div>DemoEffect
        <h1>Name :{name}</h1>
        <button onClick={()=>setname("ketan")}>chnage name</button>
    </div>
  )
}

export default DemoEffect