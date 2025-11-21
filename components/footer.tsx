"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';
import "/app/globals.css";

export default function Footer() {
    return (
        <footer id="footer" className="bakery-footer py-5">
            <Container>
                <Row>
                    {/* Column 1 */}
                    <Col md={3} className="mb-4">
                        <h3 className="footer-title">Explore</h3>
                        <ul className="footer-list">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Lookbook</a></li>
                            <li><a href="#">Sweet Gallery</a></li>
                            <li><a href="#">Our Specials</a></li>
                            <li><a href="#">Seasonal Picks</a></li>
                        </ul>
                    </Col>

                    {/* Column 2 */}
                    <Col md={3} className="mb-4">
                        <h3 className="footer-title">Community</h3>
                        <ul className="footer-list">
                            <li><a href="#">Community Talks</a></li>
                            <li><a href="#">User Stories</a></li>
                            <li><a href="#">Tips & Sharing</a></li>
                            <li><a href="#">Q&A Forum</a></li>
                            <li><a href="#">Join Discussion</a></li>
                        </ul>
                    </Col>

                    {/* Column 3 */}
                    <Col md={3} className="mb-4">
                        <h3 className="footer-title">Our Info</h3>
                        <ul className="footer-list">
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Contact</a></li>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </Col>

                    {/* Column 4 */}
                    <Col md={3} className="mb-4">
                        <h3 className="footer-title">Stay Connected</h3>
                        <Form className="mb-3">
                            <InputGroup>
                                <Form.Control className="footer-input" type="text" placeholder="Search sweets..." />
                                <Button className="footer-btn">Go</Button>
                            </InputGroup>
                        </Form>

                        <h3 className="footer-title mt-4">Follow Us</h3>
                        <ul className="social-icons d-flex gap-3 mt-2">
                            <li><a href="#"><i className="bi bi-facebook"></i></a></li>
                            <li><a href="#"><i className="bi bi-twitter"></i></a></li>
                            <li><a href="#"><i className="bi bi-instagram"></i></a></li>
                            <li><a href="#"><i className="bi bi-youtube"></i></a></li>
                            <li><a href="#"><i className="bi bi-pinterest"></i></a></li>
                        </ul>
                    </Col>
                </Row>

                <Row>
                    <Col md={12} className="text-center mt-4">
                        <hr className="footer-line" />
                        <p className="footer-copy">All rights reserved • Brenda Anastasya's Sweets & Pastries Lookbook Community 🍓</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}