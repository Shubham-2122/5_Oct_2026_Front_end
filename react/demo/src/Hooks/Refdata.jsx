// useref : reffrence pass 
// re-render stop 
// without resresh page
// useref : real dom effect

import React, { useRef } from 'react'

function Refdata() {

    const refelement = useRef()

    const getclick=()=>{
        refelement.current.focus();
    }

    const getcolor=()=>{
        refelement.current.style.background = "blue"
        refelement.current.style.color="white"
    }

  return (
    <div>
        <h1>Use ref data</h1>

        <input ref={refelement} type="text" placeholder='Enter your name' name="" id="" />
        <input type="submit" onClick={getclick} value="getclick" name="" id="" />
        <input type="submit" onClick={getcolor} value="getclick" name="" id="" />
    </div>
  )
}

export default Refdata