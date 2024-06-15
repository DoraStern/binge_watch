import React, { useContext } from 'react'
import { Navbar, Container, Nav } from 'react-bootstrap'

import { NavLink } from "react-router-dom"
import { AuthContext } from './AuthContext';
 

function NavbarComponent() {
  

  const { isAuthenticated, logout } = useContext(AuthContext); // Access isAuthenticated and logout from context

  console.log('isAuthenticated:', isAuthenticated);

  const handleLogout = () => {
    logout(); 
  };
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">BingeWatch</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mr-auto">
              <NavLink to="/"   className="link-secondary link-underline-opacity-0"  >Home</NavLink>
            
            {!isAuthenticated && ( // Conditionally render login button based on context value
              <NavLink to="/login" className="link-secondary link-underline-opacity-0">Login</NavLink>
            )}
            {isAuthenticated && (
              <>
              <NavLink to="/profile" className="link-secondary link-underline-opacity-0">Profile</NavLink>
              <NavLink to="/" onClick={handleLogout} className="link-secondary link-underline-opacity-0">Logout</NavLink>              </>
            )}
            
      
      
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
  )
}

export default NavbarComponent

//rfce+Enter