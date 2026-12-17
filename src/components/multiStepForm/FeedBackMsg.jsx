import React, { useState } from 'react'

const FeedBackMsg = ({formState,formData,setFormData}) => {
    const[feedBackMsg, setFeedBackMessage] = useState('');

    

    const changeHandler = (e)=>{
        const val = e.target.value;
        setFeedBackMessage( val);
        setFormData((prev) => ({...prev, feedBackMsg: val}));
        // console.log(formData)
    }

  return (
    <div className={formState === 1 ? 'activeForm formPage' :'formPage'}>
        <p>Enter your feedback</p>
        <textarea className='text-field' name="feedBackMsg" id="feedBackMsg" value={feedBackMsg} onChange={(e) => changeHandler(e)} ></textarea>
    </div>
  )
}

export default FeedBackMsg;