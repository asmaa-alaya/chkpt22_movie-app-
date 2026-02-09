import React from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

function AddMovie({movies, setmovies}) {
    // console.log(typeof (movies));
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const [newMovie, setnewMovie] = useState({
        id:"",title: "",img:"",year: "",genre: "",director: "",mainActors: "",iconicWhy: "",rating:""
    })

    const handleAdd = () => setmovies([...movies,newMovie]);
    return (
        <>
            <Button variant="light" onClick={handleShow}>
                Add a New Movie
            </Button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add a new movie</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Movie name</Form.Label>
                            <Form.Control type="text" placeholder="Enter the movie name" onChange={(e)=>setnewMovie({...newMovie,title:e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Poster</Form.Label>
                            <Form.Control type="text" placeholder="Enter the poster url" onChange={(e)=>setnewMovie({...newMovie,img:e.target.value
                            })} />
                            <Form.Text className="text-muted">
                               Pay attention! you need to need enter a URL.
                            </Form.Text>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Movie desciption</Form.Label>
                            <Form.Control type="text" placeholder="Enter the movie desciption" onChange={(e)=>setnewMovie({...newMovie,iconicWhy:e.target.value})}/>
                            
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Movie rating</Form.Label>
                            <Form.Control type="text" placeholder="Enter a number out of 5" onChange={(e)=>setnewMovie({...newMovie,rating:e.target.value})} />
                        </Form.Group>
                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="dark" onClick={()=>{handleAdd();handleClose()}}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default AddMovie