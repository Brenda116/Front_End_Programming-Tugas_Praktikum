"use client";
import { Container, Row, Col, Image, Button } from "react-bootstrap";

function RecommendationsSection() {
  const recommendations = [
    {
      title: "La Crème Dorée",
      img: "images/rec1.jpg",
      desc:
        "I love their orange cakes soooo muchhh because each one is crafted with fresh, local ingredients and has a perfect balance of flavors. The ambiance of the bakery also makes it a lovely spot to relax.",
      author: "Sanny Carolius",
      published: "November 20, 2025",
      location: "St. Angelo Street",
      link: "#",
    },
    {
      title: "Sucre et Sel",
      img: "images/rec2.jpg",
      desc:
        "Their pastries are simply divine! I especially recommend the Red Bunny On A Roll—they’re sweet, creamy, and soft that it feels like it melts in your mouth.",
      author: "Happy Calista",
      published: "October 15, 2025",
      location: "Rue de la Pâtisserie",
      link: "#",
    },
    {
      title: "Pâtisserie Lumière",
      img: "images/rec3.jpg",
      desc:
        "I adore their artisanal bread. Each loaf is baked to perfection, with a crisp crust and soft, flavorful interior. Perfect for brunch or gifting!",
      author: "Kathleen Klavinka",
      published: "September 30, 2025",
      location: "Boulevard Lumière",
      link: "#",
    },
  ];

  return (
    <section style={{ background: "var(--sand)" }}>
      <Container className="recommendations-section">
        <h2 className="section-title text-center mb-5 font-grandstander">
          .𖥔 ݁ ˖๋ ࣭ ⭑ Recommendations .𖥔 ݁ ˖๋ ࣭ ⭑
        </h2>

        <Row className="g-4">
          {recommendations.map((r, idx) => (
            <Col md={4} className="text-center" key={idx}>
              <div className="recommendation-card position-relative overflow-hidden">
                <Image src={r.img} alt={r.title} fluid className="rounded" />

                <div className="recommendation-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-3">
                  <p className="overlay-desc text-white">{r.desc}</p>
                  <Button
                    href={r.link}
                    target="_blank"
                    className="px-3 py-1 rounded-4 btn-visitplace mt-2"
                  >
                    Visit Place
                  </Button>
                </div>
              </div>

              <h4 className="fw-semibold mt-3 font-averia">{r.title}</h4>
              <p className="mb-1 small-text font-poppins">
                Recommended by {r.author}
              </p>
              <p className="smaller-text font-poppins">
                Published on {r.published} <br/> 📍 {r.location}
              </p>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-4">
          <Button href="#" className="px-4 py-2 rounded-5 btn-readmore">
            More Of Our Users Recommendations!
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default RecommendationsSection;
