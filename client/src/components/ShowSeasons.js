import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Spinner, Button, Accordion, Image } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import NavbarComponent from './NavbarComponent';

function ShowSeasons() {
  const { showId } = useParams();
  const [seasons, setSeasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSeasons = async () => {
      try {
        const response = await fetch(`https://api.tvmaze.com/shows/${showId}/seasons`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSeasons(data);
      } catch (error) {
        console.error('Error fetching seasons: ', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSeasons();
  }, [showId]);

  const fetchEpisodesForSeason = async (seasonId) => {
    try {
      const response = await fetch(`https://api.tvmaze.com/seasons/${seasonId}/episodes`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching episodes for season ${seasonId}: `, error);
      return [];
    }
  };

  const handleAccordionClick = async (index, seasonId) => {
    if (seasons[index].episodes) {
      // If episodes are already fetched, do nothing
      return;
    }
    try {
      setLoading(true);
      const episodes = await fetchEpisodesForSeason(seasonId);
      setSeasons(prevSeasons => {
        const updatedSeasons = [...prevSeasons];
        updatedSeasons[index].episodes = episodes;
        return updatedSeasons;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavbarComponent />
      
      <Container className="pt-3">
        <Button onClick={() => navigate('/discover')} className="mb-3">Back</Button>
        {loading ? (
          <div className="d-flex justify-content-center">
            <Spinner animation="border" role="status">
              <span className="sr-only">Loading...</span>
            </Spinner>
          </div>
        ) : (
          <Accordion defaultActiveKey="0">
            {seasons.map((season, index) => (
              <Accordion.Item key={index} eventKey={index.toString()} onClick={() => handleAccordionClick(index, season.id)}>
                <Accordion.Header className="mx-2 my-2">Season {season.number}</Accordion.Header>
                <Accordion.Body>
                  {season.episodes ? (
                    season.episodes.map((episode, episodeIndex) => (
                      <Card className="mx-auto mb-3" key={episodeIndex}>
                        <Row noGutters>
                        <Col md={4} className="d-flex justify-content-center px-4 py-2">
              <Image src={episode.image?.medium} alt={episode.name} fluid />
            </Col>
                          <Col md={7}>
                            <Card.Body className="my-4 mx-4 text-justify">
                              <Card.Title>Episode {episode.number}: {episode.name}</Card.Title>
                              <Card.Text dangerouslySetInnerHTML={{ __html: episode.summary }}></Card.Text>
                            </Card.Body>
                          </Col>

                          <Col md={1}>Watched</Col>
                        </Row>
                      </Card>
                    ))
                  ) : (
                    <div className="d-flex justify-content-center">
                      <Spinner animation="border" role="status">
                        <span className="sr-only">Loading episodes...</span>
                      </Spinner>
                    </div>
                  )}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
      </Container>
    </>
  );
}

export default ShowSeasons;
