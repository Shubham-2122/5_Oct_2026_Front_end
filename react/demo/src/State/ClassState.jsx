// class : constor 
// varibale this.state : defined 
// function this.setSate() : value change

import React, { Component } from 'react'
import ImageData from './ImageData'

class ClassState extends Component {
  constructor() {
    super()
    this.state = {
      name: "shubham",
      count: 0,
      isImage: true
    }
  }
  render() {
    console.log(this.state)
    return (
      <div>
        <h1>Hello : {this.state.name}</h1>
        <button onClick={() => this.setState({ name: "ketan" })}>chnage name</button>
        <button onClick={() => this.setState({ name: "varj" })}>chnage name 2</button>

        <h1>Count : {this.state.count}</h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>Increment</button>
        <button onClick={() => this.setState({ count: this.state.count - 1 })}>Decrement</button>
        <button onClick={() => this.setState({ count: 0 })}>Reset</button>

        <br />
        <hr />

        <button onClick={() => this.setState({ isImage: false })}>Hide</button>
        <button onClick={() => this.setState({ isImage: true })}>show</button>
        <button onClick={() => this.setState({ isImage: !this.state.isImage })}>toggle</button>

        {
          this.state.isImage ? <ImageData /> : false
        }

      </div>
    )
  }
}

export default ClassState