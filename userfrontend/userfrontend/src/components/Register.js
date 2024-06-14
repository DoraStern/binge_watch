import { Card, Container,Alert } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import NavbarComponent from "./NavbarComponent";
export default function User() {


  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [usernameExists, setUsernameExists] = useState(false); // State variable to track if username already exists
  const [deletedUser, setDeletedUser] = useState(null);

  const handleClick = (e) => {
    e.preventDefault();
    const user = { username, password };
    console.log(user);


    const usernameExists=users.some((user)=>user.username === username);
    if (usernameExists){
      setUsernameExists(true);
      console.log("Username already exists");
      return; // Exit function if username already exists
    }
    fetch("http://localhost:8080/user/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user), 
    }).then(() => {
      console.log("New user added.");
      fetchUserData();
    });

    
  };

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
      <Container style={{padding:'30px'}}>
        <InputGroup className="mb-3">
          <Form.Control
            placeholder="Username"
            aria-label="Username"
            aria-describedby="basic-addon1"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </InputGroup>
        <InputGroup className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            aria-label="Password"
            aria-describedby="basic-addon1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </InputGroup>
        <Link to="/wishlist">
        <Button variant="primary" onClick={handleClick} >Submit</Button></Link>
        <br/>
        {usernameExists && ( // Conditionally render the message if usernameExists is true
        
          <Alert variant="danger">Username already exists</Alert>
        )}

        
       
      </Container>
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
