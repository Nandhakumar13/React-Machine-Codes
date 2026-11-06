import React from 'react'

const PokeCharDetail = ({data}) => {
  return (
    <div className='detailCard_container'>
        {data.name}
    </div>
  )
}

export default PokeCharDetail