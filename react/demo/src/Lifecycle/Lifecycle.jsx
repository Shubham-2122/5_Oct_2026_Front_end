import React, { Component } from 'react'

class Lifecycle extends Component {
    constructor(){
        super()
        this.state = {
            name :"shubham"
        }
    }
    // 1) mouthing : inital value
    componentDidMount(){
        console.log("Mouting phase")
    }

    // 2) updated phase
    componentDidUpdate(){
        console.log("Updated phase")
    }

    // 3) unmouting phase
    componentWillUnmount(){
        console.log("unmouthing phase")
    }

    componentDidCatch(){
        console.log("hello")
    }

    // shouldComponentUpdate(){
    //     console.log("djb")
    // }
  render() {
    return (
      <div>
        <h1>react class life cycle</h1>

        {/* 1) mouting phase : initial phase
            2) updated phase : we change data
            3) unmoutig phase : null data
        */}

        <h1>Name : {this.state.name}</h1>
        <button onClick={()=>this.setState({name:"sujal"})}>Chnage name</button>

      </div>
    )
  }
}

export default Lifecycle