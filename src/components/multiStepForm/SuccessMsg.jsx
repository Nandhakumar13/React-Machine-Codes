import React from 'react'

const SuccessMsg = ({formState}) => {
  return (
    <div className={formState === 2 ? 'activeForm formPage' :'formPage'}>
        <h4>Thanks for submitting your feedback</h4>
        <p>Your feedback submitted successfully</p>
    </div>
  )
}

export default SuccessMsg