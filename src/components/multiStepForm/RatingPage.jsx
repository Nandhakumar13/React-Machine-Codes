import React from 'react'

const RatingPage = ({formState}) => {
  return (
    <div className={formState === 0 ? "activeForm formPage" :"formPage"}>RatingPage</div>
  )
}

export default RatingPage