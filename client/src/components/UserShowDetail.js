import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Spinner, Image, Button } from 'react-bootstrap';

function UserShowDetail({ showDataList = [] }) {
    const token = localStorage.getItem('token');
  
    const addToLibrary = async (showId) => {
      if (!token) {
        alert('You need to be logged in to add shows to your library');
        return;
      }
  
      try {
        const response = await fetch('http://localhost:3001/add-to-library', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-access-token': token,
          },
          body: JSON.stringify({ showId }),
        });
  
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
  
        const result = await response.json();
        alert(result.message);
      } catch (error) {
        console.error('Error adding show to library: ', error);
      }
    };
  
    const truncateHTML = (html, n) => {
      const div = document.createElement('div');
      div.innerHTML = html;
      let text = div.textContent || div.innerText || '';
      if (text.length > n) {
        text = text.slice(0, n) + '...';
      }
      div.textContent = text; // Set the truncated text back
      return div.innerHTML;
    };
  
    return (
      <Container className="pt-3">
        {showDataList.map((showData, index) => (
          <Card className="mx-auto mb-3" key={index}>
            <Row noGutters>
              <Col md={2} className="d-flex justify-content-center px-4 py-2">
                <Image src={showData.image?.medium} alt={showData.name} fluid />
              </Col>
              <Col md={10}>
                <Row>
                  <Card.Body  className="my-4 mx-4">
                    <Card.Title className="text-center">{showData.name} {showData.premiered && (
                      <>
                        {"( "}
                        {new Date(showData.premiered).getFullYear()}
                      </>
                    )}
                    {showData.ended ? (
                      <>
                        {" - "}
                        {new Date(showData.ended).getFullYear()}
                        {" ) "}
                      </>
                    ) : (
                      " - Ongoing )"
                    )}</Card.Title>
                    <Card.Text dangerouslySetInnerHTML={{ __html: truncateHTML(showData.summary, 300) }}></Card.Text>
                  </Card.Body>
                </Row>
                
              </Col>
            </Row>
          </Card>
        ))}
      </Container>
    );
  }

export default UserShowDetail;
