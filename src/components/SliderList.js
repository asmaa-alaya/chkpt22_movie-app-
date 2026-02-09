import React from 'react';
import SliderCard from './SliderCard';
import ThumbnailCard from './ThumbnailCard';
import './sliderList.css';

function SliderList({ TopBoxOffice }) {
    console.log(TopBoxOffice)
    return (
        <div>

            <div className='carousel next'>
                <div className='list'>
                    {TopBoxOffice.map((el) => <SliderCard el={el} />)}
                </div>
            </div>
            <div className='thumbnail'>
                {TopBoxOffice.map((el) => <ThumbnailCard el={el} />)}
            </div>
            <div className='arrows'>
                <button id='prev'> &#129168; </button>
                <button id='next'> &#129170; </button>
            </div>
        </div>
    )
}
export default SliderList