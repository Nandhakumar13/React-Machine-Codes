import React, { useState } from 'react'
import './style.css';

const TigerAnalytics = () => {
    const[count,setCount] = useState(0);
    const[rows, setRows] = useState(Array(count).fill(0))
  return (
    <div>
        <input type="text" value={count} onChange={setCount(parseInt(e.target.value))}/>

        {rows.length !== 0 && (
            <div className='container'>
                {rows.map((elem,index) => (
                    <div className='cell' key={index} onClick={(e) => cellHandler(elem,index)}>{elem}</div>
                ))}
            </div>
        )}
    </div>
  )
}

export default TigerAnalytics;