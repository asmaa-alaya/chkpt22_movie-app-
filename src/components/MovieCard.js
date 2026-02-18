import React from 'react';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import ReactStars from 'react-stars'

function MovieCard({ el }) {

    return (
        <Link to={`/trailer/${el.title}`}style={{textDecoration:"none", color:"#eee"}}>
            <Card title={el.title} className='moviecard'>
                <Card.Img variant="top" src={el.img} className='cardimg' />
                <Card.Body className='cardbodyy'>
                    <Card.Title>{el.title}</Card.Title>
                    <Card.Text className='cardtext'>
                        {el.iconicWhy}
                    </Card.Text>
                    <ReactStars
                        count={5}
                        size={24}
                        color2={'#e40814'}
                        edit={false}
                        value={el.rating}
                    />
                </Card.Body>
            </Card>
        </Link>
    )
}

export default MovieCard