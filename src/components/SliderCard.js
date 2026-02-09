import React from 'react'

function SliderCard({el}) {

  return (
         <div className='item'>
            <img src={el.poster}/>
            <div className='content'>
                <div className='name'>{el.name}</div>
                <div className='genre'>{el.genre}</div>
                <div className='rating'>{el.rating}</div>
                <div className='info'>{el.info}</div>
                
                <div className='buttons'>
                    <button>SEE MORE</button>
                    <button>SUBSCRIBE</button>
                </div>

            </div>
        </div>
  )
}

export default SliderCard