import React from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import ReactStars from 'react-stars';

function Navbarr({ settext, setrate }) {
  return (
    <header>
      <Navbar expand="lg" className="bg-body-tertiary" >
        <Container fluid>
          <Navbar.Brand href="#" ><img className='logo' src='/Fakeflix_logo.png' /></Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: '100px' }}
              navbarScroll
            >
              <Nav.Link href="#action1" className='navss'> <Link to= "/">Home</Link></Nav.Link>
              <Nav.Link href="#action2" className='navss'><Link to="/about" >Movies</Link></Nav.Link>
              <Nav.Link href="#action2" className='navss'><Link to="/contact" > Tv Series</Link></Nav.Link>
            </Nav>
            <ReactStars
              count={5}
              size={24}
              color2={'#e40814'}
              edit={true}
              onChange={(newRating)=>setrate(newRating)}
            />
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                onChange={(e) => { settext(e.target.value) }}
              />
              <Button variant="outline-success" className='navss'>Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>

  )
}

export default Navbarr