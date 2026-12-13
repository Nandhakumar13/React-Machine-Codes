import React, { useEffect, useState } from "react";
import "./style.css";

const TwoDimensionBox = () => {
  const [count, setCount] = useState(0);
  const [rows, setRows] = useState(Array(count).fill(0));

//   useEffect(() => {
//     console.log("updated rows", rows);
//   }, [rows]);

  const cellCreateHandler = () => {
    // setCount(count);
    let i = 0;
    let res = [];
    console.log(count);
    while (i < count) {
      res.push([...Array(Number(count)).fill(0)]);
      i++;
    }
    setRows(res);
    //    console.log("rows", rows);
  };

  const cellHandler = (elem, rowindex,colIndex) => {
    console.log(elem, rowindex,colIndex, rows[rowindex][colIndex]);
    let newRow = rows.map((row)=>[...row]);
    if(elem !== 0){
        newRow[rowindex][colIndex]+=1;
    }else{
        let flatArr = rows.flat();
        let max = Math.max(...flatArr);
        newRow[rowindex][colIndex] = max+1;
    }
    setRows(newRow);
  };

  return (
    <div>
      <input
        type="text"
        value={count}
        onChange={(e) => setCount(e.target.value)}
      />
      <button onClick={() => cellCreateHandler()}>Proceed</button>

      {rows.length !== 0 && (
        <div className="container" style={{'--column':rows.length}}>
          {rows.map((elem, rowindex) =>
            elem.map((elem, colIndex) => (
              <div
                className="cell"
                key={rowindex+""+colIndex}
                onClick={(e) => cellHandler(elem, rowindex,colIndex)}
              >
                {elem}
              </div>
            )),
          )}
        </div>
      )}
    </div>
  );
};

export default TwoDimensionBox;
