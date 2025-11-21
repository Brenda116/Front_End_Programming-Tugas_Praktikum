"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import CommunitySection from "../components/communitysection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";
import HeroSection2 from "../components/herosection2";
import RecommendationsSection from "../components/recommendationssection";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { useRouter } from 'next/navigation'

export default function Home() {

  const router = useRouter();
  
  return (
    <div className="bg-light text-dark">
      <Navbar />

      {/* HERO */}
      <main style={{ backgroundColor: "var(--sand)" }}>
        <HeroSection2 />

        {/* ABOUT SECTION */}
        <section id="about" className="py-5" style={{ background: "var(--sand)" }}>
          <Container className="py-5">
            <Row className="align-items-center">

              {/* TEXT */}
              <Col 
                md={6}
                className="order-2 order-md-1 animate__animated animate__fadeInLeft"
              >
                <h2 
                  className="fw-bold mb-3 tracking-wide"
                  style={{
                    fontFamily: "var(--font-grandstander)",
                    color: "var(--espresso)",
                    fontSize: "2.4rem"
                  }}
                >
                  About <span className="font-lora" style={{ fontStyle: "italic", letterSpacing: "3px", fontWeight:"bold" }}>Dolcé Atelier</span>
                </h2>

                <p 
                  className="text-muted mb-4"
                  style={{
                    fontFamily: "var(--font-averia)",
                    fontSize: "1.1rem",
                    lineHeight: "1.8"
                  }}
                >
                  Dolcé Atelier is a curated bakery lookbook showcasing 
                  sweet creations, artisanal favorites, and inspiring 
                  recipes that shape our culinary vision.
                </p>

                <Button
                  onClick={() => router.push('#')}
                  className="about-btn"
                  size="lg"
                >
                  Learn More About Us
                </Button>
              </Col>

              {/* IMAGE */}
              <Col 
                md={6} 
                className="order-1 order-md-2 mb-4 animate__animated animate__fadeInRight"
              >
                <div className="about-wrapper">
                  <div 
                    className="about-image-wrapper rounded-4 shadow-lg overflow-hidden"
                    style={{ border: "1px solid var(--espresso)", position: "relative" }}
                  >
                    {/* IMAGE */}
                    <Image
                      src="/images/about.jpg"
                      alt="About Dolcé Atelier"
                      fill
                      className="about-img base-img"
                      style={{ objectFit: "cover" }}
                    />

                    {/* IMAGE HOVER */}
                    <Image
                      src="/images/about2.jpg"
                      alt="About Hover"
                      fill
                      className="about-img hover-img"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="about-caption text-center">
                    <p className="caption-base mt-3 font-lora">St. Marcellin Lane – Marvélline – Tart Collection 2024</p>
                    <p className="caption-hover mt-3 font-lora">St. Étoira Lane – Étoira Bakery – Cromboloni Collection 2023</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* RECOMMENDATIONS SECTION */}
        <RecommendationsSection />
        
        {/* IMAGE CAROUSEL */}
        <HeroSection />

        {/* COMMUNITY SECTION */}
        <section className="" style={{ color: "var(--espresso)" }}>
          <CommunitySection />
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-5">
          <ContactSection />
        </section>

        {/* FOOTER */}
        <Footer />
      </main>
    </div>
  );
}
