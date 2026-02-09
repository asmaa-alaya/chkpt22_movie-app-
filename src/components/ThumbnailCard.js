import React from 'react'

function ThumbnailCard({ el }) {
    return (
        <div className='item'>
            <img src={el.poster} />
            <div className='content'>
                <div className='title'>{el.name}</div>
                <div className='des'>{el.genre}</div>
            </div>
        </div>
    )
}

export default ThumbnailCard