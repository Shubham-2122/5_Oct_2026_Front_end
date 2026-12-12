// props : it's simple type of property / parameter
// props : one compoenent to another compoenent data pass 
// props : it only read / they can not modify data
// props : class and function

import React from 'react'
import ClassProps from './ClassProps'
import FuncProps from './FuncProps'

function MainProps() {
    return (
        <div className=''>

            {/* class props */}

            <div className="container">
                <h1>Class Props Show</h1>
                <div className="row">
                    <ClassProps title="car 1" desc="Hello car" img="https://cdn.pixabay.com/photo/2017/03/27/14/56/auto-2179220_1280.jpg" />
                    <ClassProps title="car 2" desc="asdghasdg" img="https://cdn.pixabay.com/photo/2016/05/18/10/52/buick-1400243_1280.jpg" />
                    <ClassProps title="car 3" desc="Hello car" img="https://cdn.pixabay.com/photo/2017/03/27/14/56/auto-2179220_1280.jpg" />
                    <ClassProps title="car 4" desc="asdghasdg" img="https://cdn.pixabay.com/photo/2016/05/18/10/52/buick-1400243_1280.jpg" />
                    <ClassProps title="car 5" desc="Hello car" img="https://cdn.pixabay.com/photo/2017/03/27/14/56/auto-2179220_1280.jpg" />
                    <ClassProps title="car 6" desc="asdghasdg" img="https://cdn.pixabay.com/photo/2016/05/18/10/52/buick-1400243_1280.jpg" />
                </div>
            </div>

            <div className="container">
                <h1>Function Compoenent Props</h1>
                <div className="row">
                    <FuncProps title="car 2" desc="ghsgj" img="https://cdn.pixabay.com/photo/2024/01/17/12/06/car-8514314_1280.png" />
                    <FuncProps title="car 2" desc="ghsgj" img="https://cdn.pixabay.com/photo/2024/01/17/12/06/car-8514314_1280.png" />
                    <FuncProps title="car 2" desc="ghsgj" img="https://cdn.pixabay.com/photo/2024/01/17/12/06/car-8514314_1280.png" />
                    <FuncProps title="car 2" desc="ghsgj" img="https://cdn.pixabay.com/photo/2024/01/17/12/06/car-8514314_1280.png" />
                    <FuncProps title="car 2" desc="ghsgj" img="https://cdn.pixabay.com/photo/2024/01/17/12/06/car-8514314_1280.png" />
                </div>
            </div>
        </div>
    )
}

export default MainProps