// component : that is block of code when we need when we use it/call it 
// class and function 
// class : render 

// import React, { Component } from "react";

// class ClassCompo extends Component{
//     render(){
//         return(
//             <h1>this Class Compoenent</h1>
//         )
//     }
// }

// export default ClassCompo;

// import React, { Component } from 'react'

//  class ClassCompo extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Hello RCE : react class export</h1>
//       </div>
//     )
//   }
// }

// export default ClassCompo

import React, { Component } from 'react'

export default class ClassCompo extends Component {
  render() {
    return (
      <div>ClassCompo RCC </div>
    )
  }
}
