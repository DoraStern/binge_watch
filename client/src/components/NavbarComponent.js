import React, { useContext } from 'react'
import { Navbar, Container } from 'react-bootstrap'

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
    {isAuthenticated && (
          <>
          
           <NavLink to="/home" className="link-secondary link-underline-opacity-0 my-2 mx-2">Home</NavLink> </>
        )}
      
      
        <NavLink to="/discover" className="link-secondary link-underline-opacity-0 my-2 mx-2">Discover</NavLink>
        {!isAuthenticated && (
          <NavLink to="/login" className="link-secondary link-underline-opacity-0 my-2 mx-2">Login</NavLink>
        )}
        {isAuthenticated && (
          <>
          
            <NavLink to="/profile" className="link-secondary link-underline-opacity-0 my-2 mx-2">Profile</NavLink>
            <NavLink to="/" onClick={handleLogout} className="link-secondary link-underline-opacity-0 my-2 mx-2 ml-auto">Logout</NavLink>  </>
        )}
      
    </Navbar.Collapse>
  </Container>
</Navbar>
  )
}

export default NavbarComponent

//rfce+Enter