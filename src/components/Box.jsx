import React from 'react'

const Box = ({color}) => {
  return (
    <div className='Box' style={{
        background:color,
        height:"200px",
        width:"200px"
    }}
    >
       <p style={{
        textAlign:"center",
        lineHeight:"200px"
       }}>{color}</p>
    </div>
  )
}

export default Box