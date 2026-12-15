import React from 'react'

const FeedBackMsg = ({formState}) => {
  return (
    <div className={formState === 1 ? 'activeForm formPage' :'formPage'}>FeedBackMsg</div>
  )
}

export default FeedBackMsg