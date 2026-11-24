import { useContext, useEffect, useState } from 'react'
import './App.css';
import DropDown from './components/dropDown/DropDown'
import { useTheme } from "./context/ThemeContext";

function App() {
  const [count, setCount] = useState(0);
  const[retry,setRetry] = useState(0);

  const {theme,themeHandler} = useTheme();

  const [userData,setUserData] = useState({
    userName:'',
    userCompany:""
  });
  const [displayData,setDisplayData] = useState([]);

  const countHandler = () => {
    setCount(count+1);
  }



  // useEffect(()=>{
  //   console.log("Count value changed")
  // },[count])
  let retryVal = 0;
  const retryHandler = () =>{
      // setRetry(retry+1);
      retryVal++;
      console.log("retry value", retryVal);
  }

  console.log("Component Rendered. Retry value is", retry);


  const changeHandler = (e) => {
    const {name,value} = e.target;
    setUserData((prev) => ({...prev,[name]:value}));
  }

  const submitHandler = (e) => {
    if(userData.userName == '' || userData.userCompany == ''){
      alert("Enter the value in the fields");
      return;
    }

    setDisplayData((prev) => ([...prev,userData]));

    setUserData({
      userName:'',
      userCompany:''
    })
  }




  return (
    <>
      {/* <DropDown></DropDown> */}
      <p>Count value is {count}</p>
      <p key={retryVal}>Retry value is {retryVal}</p>
      <button onClick={()=> countHandler()}>Click</button>
      <button onClick={()=>retryHandler()}>Retry</button>


      <input type="text" name="userName" value={userData.userName} onChange={(e)=>changeHandler(e)} />
      <input type="text" name="userCompany" value={userData.userCompany} onChange={(e)=>changeHandler(e)} />
      <button onClick={submitHandler}>Submit</button>


      <div>
        {displayData.length === 0 ? 'Data not available' : 
          displayData.map((elem,index) =>(
            <div key={index}>
              <p>{elem.userName}</p>
              <p>{elem.userCompany}</p>
            </div>
          ))
        }
      </div>


      <div>
        <h4>Theme Provider</h4>
        <button onClick={themeHandler}>Toggle Theme</button>
        <p>theme value is {theme}</p>
      </div>
    </>
  )
}

export default App
