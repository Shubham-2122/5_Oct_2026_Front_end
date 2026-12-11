// jsx : javscript syntax xml / esentibal
// jsx : html readbale 
// js vs jsx : 0.1 sec Fast
// {} : html allow 
// real dom vs virtual dom
// <></> : fragement 
// class : className

import React from 'react'

function Hello() {
  
    // console.log("Hello")

    let name = "shubham"
    // console.log(name)

    let data = {
        name : "varj",
        age:32,
        course :"front-end"
    }

    console.log(data)
    console.log(data.age)

    let test = <ul>
        <li>asdsa</li>
        <li>asdf</li>
        <li>sdvsd</li>
    </ul>

    return (
    <>
        Hello Jsx compoenet
        <h1>hello data</h1>

        <h2>Hello {name}</h2>

        <h2>Hello name {data.name} and age {data.age}</h2>

        {test}

        {10+20}

        <h1 className=' '>Helo data</h1>

    </>
  )
}

export default Hello