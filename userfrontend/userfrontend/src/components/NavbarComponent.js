import React from 'react'
import { Navbar, Container, Nav } from 'react-bootstrap'
import { NavLink } from "react-router-dom";

function NavbarComponent() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">Hiking Site idk</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <NavLink to="/"   className="link-secondary link-underline-opacity-0"  >Home</NavLink>
            
            
      
      <NavLink to="/login"   className="link-secondary link-underline-opacity-0" >Login</NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
  )
}

export default NavbarComponent

//rfce+Enter