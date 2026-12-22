import React from 'react'
import A from './propsDriling/A'
import ChildA from './contexthooks/ChildA'

function MainContext() {
  return (
    <div>
        <h1>hello context data</h1>

        {/* props drlling : A - B - C - D */}
        {/* <A /> */}


        {/* context */}
        {/* 1) create context 
        2) provider     
        3) usecontext */}
        <ChildA />
    </div>
  )
}

export default MainContext