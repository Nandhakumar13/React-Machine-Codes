import React, { useState } from 'react'

const SaveForm = () => {
    const [data,setData] = useState({
        userName:"",
        emailID:"",
        message:""
    });

    const changeHandler = (e) => {
        const{name,value} = e.target;
        setData((prev) => ({...prev, [name]:value}))
    }

    const submitForm = ()=>{
        console.log("User Details", data);
        setData({
            userName:"",
            emailID:"",
            message:""
        })
    }


  return (
    <div className='display-flex flex-column align-items-center justify-content-center'>
        <div style={{'width':'300px'}}>
            <input type="text" name='userName' value={data.userName} onChange={(e) => changeHandler(e)}  placeholder='Enter Name' />
            <input type="text" name='emailID' value={data.emailID} onChange={(e) => changeHandler(e)}  placeholder='Enter Email ID' />
            <input type="text" name='message' value={data.message} onChange={(e) => changeHandler(e)}  placeholder='Enter Message' />
            <button style={{width:'100%'}} onClick={()=>submitForm()}> Submit</button>
        </div>
        
    </div>
  )
}

export default SaveForm