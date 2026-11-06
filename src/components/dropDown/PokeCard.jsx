import React from 'react';
import './pokecard.css';

export const PokeCard = ({item}) => {
  return (
    <div className='card-container'>
        {item.name}
    </div>
  )
}


