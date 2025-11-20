import React from 'react'
import { useState } from 'react'

const ColorPicker = () => {

    const [color,setColor] = useState("#ffffff");

    let handleColorChange = (e)=>{
        setColor(e.target.value);
    }
  return (
    <>
      <div className='container'>
        <h1>Color Picker</h1>

        <div className="display" style={{backgroundColor:color}}>
            <p>Selected Color: {color}</p>
        </div>

        <label>Select a Color</label>
        <input type="color" value={color} onChange={handleColorChange}/>
      </div>
    </>
  )
}

export default ColorPicker
