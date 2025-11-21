'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function CommunitySection() {
    return (
        <section className="communitysection-card">
            <Container>
                <Row className='mb-3'>
                    <Col md={12} className="text-center mt-super">
                        <h2 className="community-title">.𖥔 ݁ ˖๋ ࣭ ⭑ Community Talks .𖥔 ݁ ˖๋ ࣭ ⭑</h2>
                        <p className="community-subtitle">
                            A warm place where our users share thoughts, stories, and connect with each other.
                        </p>
                    </Col>
                </Row>

                <Row>
                    <Col md={4} className="mt-3 mb-5">
                        <Card className="espresso-card">
                        <Card.Img variant="top" src="/images/image-44.jpg" />
                        <Card.Body>
                            <Card.Title>User Stories</Card.Title>
                            <Card.Text>
                            Read inspiring experiences shared by our members about their journeys and passions.
                            </Card.Text>
                            <Button className="btn-share">Join Discussion</Button>
                        </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4} className="mt-3 mb-5">
                        <Card className="espresso-card">
                        <Card.Img variant="top" src="/images/image-46.jpg" />
                        <Card.Body>
                            <Card.Title>Q&A Forum</Card.Title>
                            <Card.Text>
                            Ask questions, help others, and discover knowledge from our friendly community.
                            </Card.Text>
                            <Button className="btn-share">Ask or Answer</Button>
                        </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4} className="mt-3 mb-5">
                        <Card className="espresso-card">
                        <Card.Img variant="top" src="/images/image-45.jpg" />
                        <Card.Body>
                            <Card.Title>Tips & Sharing</Card.Title>
                            <Card.Text>
                            Explore helpful tips, insights, and fun discoveries shared by fellow users.
                            </Card.Text>
                            <Button className="btn-share">Share Yours</Button>
                        </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default CommunitySection;