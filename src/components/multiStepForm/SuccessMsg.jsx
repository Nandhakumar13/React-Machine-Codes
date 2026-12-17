import React from 'react'

const SuccessMsg = ({formState,formData}) => {
  return (
    <div className={formState === 2 ? 'activeForm formPage' :'formPage'}>
        <h4>Thanks for submitting your feedback</h4>
        <p>Your feedback submitted successfully</p>
        <div className='mg-y-15'>
          <h4>Rating Retails</h4>
          <p>Given Rating : {formData.rating}</p>
          <p>FeedBack Message : {formData.feedBackMsg}</p>
        </div>
    </div>
  )
}

export default SuccessMsg