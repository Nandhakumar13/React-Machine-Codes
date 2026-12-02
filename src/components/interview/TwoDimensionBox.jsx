import React,{useState} from "react";
import './style.css';

const TwoDimensionBox = () => {
  const [count, setCount] = useState(0);
  const [rows, setRows] = useState([]);

  const cellCreateHandler = () =>{
    // setCount(count);
    console.log("count value is", count);
    let row = Array(count).fill(0);
    setRows(row);
    console.log(rows);

  }

  const cellHandler = (elem, index)=>{
    console.log(elem, index);
  }

  return (
    <div>
      <input
        type="text"
        value={count}
        onChange={(e)=>setCount(e.target.value)}
      />
      <button onClick={()=>cellCreateHandler()}>Proceed</button>

      {rows.length !== 0 && (
        <div className="container">
          {rows.map((elem, index) => (
            <div
              className="cell"
              key={index}
              onClick={(e) => cellHandler(elem, index)}
            >
              {elem}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TwoDimensionBox;
