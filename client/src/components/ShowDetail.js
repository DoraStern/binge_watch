import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Spinner, Image } from 'react-bootstrap';

function ShowDetails() {
  const [showData, setShowData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://api.tvmaze.com/shows/1');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const show = await response.json();
        setShowData(show);
      } catch (error) {
        console.error('Error fetching data: ', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Container className="pt-3 ">
      {showData ? (
        <Card class="mx-auto">
          <Row noGutters>
            <Col md={2}>
              <Image src={showData.image.medium} alt={showData.name} fluid />
            </Col>
            <Col md={10}>
              <Card.Body>
                <Card.Title>{showData.name}</Card.Title>
                <Card.Text dangerouslySetInnerHTML={{ __html: showData.summary }}></Card.Text>
              </Card.Body>
            </Col>
          </Row>
        </Card>
      ) : (
        <div className="d-flex justify-content-center">
          <Spinner animation="border" role="status">
            <span className="sr-only">Loading...</span>
          </Spinner>
        </div>
      )}
    </Container>
  );
}

export default ShowDetails;
