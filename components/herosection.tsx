"use client"
import Carousel from 'react-bootstrap/Carousel';
import Button from "react-bootstrap/Button";
import { useRouter } from "next/navigation";

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {

    const router = useRouter();

    const slides: Slide[] = [
        {
            title: "Twisted Amber Charm",
            subtitle: "the moment filled with a toasty warmth, wrapped in the simple comfort and earthy allure of a classic pretzel.",
            imageUrl: "/images/banner_01.JPG",
        },
        {
            title: "Golden Apple Bliss",
            subtitle: "the air brightened with a gentle glow, carrying a sweetness as warm and comforting as sunlit pudding.",
            imageUrl: "/images/banner_02.JPG",
        },
        {
            title: "Blush Petal Delight",
            subtitle: "soft pink whispers bloomed in the air, wrapping the moment in sweetness and delicate charm.",
            imageUrl: "/images/banner_03.jpg",
        },
    ];

    return (
        <div 
            className="hero-wrapper mt-super" 
            style={{
                position: "relative",
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "var(--sand)",
            }}
        >
            <Carousel fade interval={4000}>
                {slides.map((slide, index) => (
                    <Carousel.Item key={index}>
                        {/* IMAGE */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                height: "105vh",
                            }}
                        >
                            <div
                                style={{
                                    backgroundImage: `url(${slide.imageUrl})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            ></div>
                            <div
                                style={{
                                    backgroundImage: `url(${slide.imageUrl})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            ></div>
                            <div
                                style={{
                                    backgroundImage: `url(${slide.imageUrl})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            ></div>
                        </div>

                        <Carousel.Caption style={{ marginBottom: "60px" }}>
                            <h1
                                className="display-4 fw-semi-bold font-lora"
                                style={{ fontStyle: "italic" }}
                            >
                                {slide.title}
                            </h1>

                            <p className="lead font-poppins" style={{ fontStyle: "italic" }}>
                                {slide.subtitle}
                            </p>
                        </Carousel.Caption>

                        <div
                            style={{
                                position: "absolute",
                                bottom: "40px",
                                left: "0",
                                right: "0",
                                display: "flex",
                                justifyContent: "center",
                            }}
                        >
                            <button
                                className="see-more-btn"
                                style={{
                                    padding: "12px 40px",
                                    borderRadius: "12px",
                                    border: "1px solid var(--sand)",
                                    backgroundColor: "rgba(255,255,255,0.35)",
                                    color: "var(--espresso)",
                                    fontFamily: "var(--font-averia)",
                                    fontSize: "1.1rem",
                                    backdropFilter: "blur(5px)",
                                }}
                                onClick={() => router.push("#")}
                            >
                                See More
                            </button>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </div>
    );
};

export default HeroSection;