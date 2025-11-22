import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; 
import "swiper/css";

import skills from "../data/skills.json";
import SkillCard from "../components/SkillCard";
import "../styles/pages.css";

export default function Home() {
  const topSkills = skills.slice(0, 4);

  // Fake top-rated providers
  const topProviders = [
    {
      id: 1,
      name: "Alice Johnson",
      skill: "Guitar Lessons",
      rating: 4.9,
      image: "/images/provider1.jpg"
    },
    {
      id: 2,
      name: "Bob Smith",
      skill: "Photography",
      rating: 4.8,
      image: "/images/provider1.jpg"
    },
    {
      id: 3,
      name: "Carol Lee",
      skill: "Cooking Classes",
      rating: 5.0,
      image: "/images/provider1.jpg"
    }
  ];

  return (
    <div className="homepage">
      {/* HERO SECTION */}
      <section className="hero-section">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Autoplay]} 
        >
          <SwiperSlide>
            <div className="hero-slide">
              <img
                src="/images/hero1.jpg"
                alt="SkillSwap Banner"
                className="hero-image"
              />
              <div className="hero-overlay hero-left">
                <h1>Learn Something New,<br />Teach What You Know</h1>
                <p>Connect locally. Grow globally.</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="hero-slide">
              <img
                src="/images/hero2.jpg"
                alt="Skill Swap"
                className="hero-image"
              />
              <div className="hero-overlay hero-left">
                <h1>Find Top-Rated Skill Providers Near You</h1>
                <p>Your community is full of experts. Connect today.</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* POPULAR SKILLS */}
      <section className="section">
        <h2 className="section-title">Popular Skills</h2>
        <div className="skills-grid">
          {topSkills.map((s) => (
            <SkillCard key={s.skillId} skill={s} />
          ))}
        </div>
      </section>

      {/* TOP PROVIDERS */}
      <section className="section">
        <h2 className="section-title">Top Rated Providers</h2>
        <div className="providers-grid">
          {topProviders.map(p => (
            <div key={p.id} className="provider-card">
              <img src={p.image} alt={p.name} className="provider-img"/>
              <h3>{p.name}</h3>
              <p>{p.skill}</p>
              <p>⭐ {p.rating}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <h3>1. Browse Skills</h3>
            <p>Search and discover skills available near you.</p>
          </div>
          <div className="step-card">
            <h3>2. Check Details</h3>
            <p>See provider info, ratings, and session availability.</p>
          </div>
          <div className="step-card">
            <h3>3. Book Session</h3>
            <p>Book quickly and easily with just a few clicks.</p>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="section">
        <h2 className="section-title">Community Board</h2>
        <div className="community-cards">
          <div className="community-card">
            <h3>Local Photography Workshop</h3>
            <p>Join fellow photography enthusiasts in your area for a weekend workshop.</p>
          </div>
          <div className="community-card">
            <h3>Cooking Swap Meetup</h3>
            <p>Learn and share recipes with other local cooks.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
