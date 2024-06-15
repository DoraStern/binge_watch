import { Card, Container } from "react-bootstrap";
import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import NavbarComponent from "../components/NavbarComponent";

export default function User() {

  const [users, setUsers] = useState([]);// State variable to track if username already exists
  const [deletedUser, setDeletedUser] = useState(null);


  const fetchUserData = () => {
    fetch("http://localhost:8080/user/getAll")
    .then(res => res.json())
    .then(result => {
      setUsers(result);
    })
    .catch(error => {
      console.error("Error fetching user data:", error);
    });
  };

  const handleDelete = (userId) => {

    alert("Deleting user")
    // Send a DELETE request to the server to delete the user
  fetch(`http://localhost:8080/user/delete/${userId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  }).then(() => {
    // Once the user is deleted, remove the user from the local state
    setUsers(users.filter(u => u.id !== userId));
    setDeletedUser(null);
     // Reset deletedUser state
  }).catch(error => {
    console.error("Error deleting user:", error);
    // Handle errors if any
  });
  };

  useEffect(()=>{
    fetch("http://localhost:8080/user/getAll")
    .then(res=>res.json())
    .then((result)=>{
      setUsers(result);
  }
  )
},[])
  return (
    <>
    <NavbarComponent/>
      
      <Container>
<h1>Users</h1>
</Container>
{users.map(user=>(
  <Container key={user.id}>
    <Card>
      <Card.Body>Id:{user.id}<br/> 
      Username:{user.username}<br/>
      Password:{user.password}

      <Button 
      key={user.id} 
      variant="primary" 
      onClick={() => handleDelete(user.id)} >Delete</Button>
      </Card.Body>
    </Card>

</Container>
))}

    </>
  );
}
