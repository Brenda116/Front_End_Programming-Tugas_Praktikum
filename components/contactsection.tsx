"use client";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

function ContactSection() {
  return (
    <Container className="my-5 py-5">
      <Row className="justify-content-center">
        <Col md={10}>
          <Card className="p-4 bakery-card">
            <div className="text-center mb-4">
              <h2 className="bakery-title">Get in Touch With Us!</h2>
              <p className="bakery-subtitle">
                We'd love to hear from you — whether it's a request, question, or sweet message.
              </p>
            </div>

            <Form className="mt-3 text-start">
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label className="bakery-label">Name</Form.Label>
                <Form.Control
                  className="bakery-input"
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label className="bakery-label">Email</Form.Label>
                <Form.Control
                  className="bakery-input"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formMessage">
                <Form.Label className="bakery-label">Message</Form.Label>
                <Form.Control
                  className="bakery-textarea"
                  as="textarea"
                  rows={10}
                  placeholder="Write your message..."
                  required
                />
              </Form.Group>

              <div className="text-center">
                <Button className="bakery-btn" type="submit">
                  Send Message
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default ContactSection;