import React from 'react'
import Box from './components/Box'

const App = () => {
  function getRandomColor(){
    let colorArray=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
    let colorCode=""
    for (let index = 0; index < 6; index++) {
      const element = colorArray[Math.floor(Math.random()*colorArray.length)];
      colorCode+=element;
    }
    return "#"+colorCode;
  }
  return (
    <div className='mainFrame'>
      {new Array(18).fill(18).map((_,i)=>{
         let clrCode=getRandomColor();
        return <Box key={i} color={clrCode}/>
      })}
    </div>
  )
}

export default App