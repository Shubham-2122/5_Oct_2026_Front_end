import React from 'react'
import "./style.css"

function Css() {

    let htmldata={
        background:"blue",
        color:"white"
    }

  return (
    <div>
        {/* css : 
        1) inline : same tag inside use  */}

        <h1 style={{background:"red",color:"white"}}>Hello inline css data</h1>

        {/* 2) internal : not allow */}

        <h2 style={htmldata}>Helo internal css</h2>

        {/* 3) external  */}

        <h3>Hello external css</h3>
    </div>
  )
}

export default Css