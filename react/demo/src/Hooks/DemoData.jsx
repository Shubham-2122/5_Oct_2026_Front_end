// usereducer : state complex , reuse logic
// combine data 

import React, { useReducer } from 'react'

const initalvalue = 1

export const reducer = (state, action) => {
    switch (action) {
        case 'increment':
            return state += 1
            break;
        case "decrement":
            return state -= 1
            break;
        case "reset":
            return state = 0
            break;
        default:
            return initalvalue
            break;
    }
}

console.log(reducer)

function DemoData() {

    const [count, dispatch] = useReducer(reducer, initalvalue)

    return (
        <div>
            <h1>hello useReducer</h1>
            <h1>Counter : {count}</h1>

            <button onClick={()=>dispatch('increment')}>increment</button>
            <button onClick={()=>dispatch('decrement')}>decrement</button>
            <button onClick={()=>dispatch('reset')}>reset</button>
        
        </div>
    )
}

export default DemoData