import React from "react";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";

function About() {
  return (
    <div style={{
      width: '100%',
      maxWidth: 520,
      margin: '0 auto',
      background: 'rgba(30,20,50,0.92)',
      borderRadius: 24,
      boxShadow: '0 4px 32px #0004',
      padding: '2.5rem 2.2rem',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'inherit',
      fontSize: '1.18em',
      letterSpacing: '0.01em',
      lineHeight: 1.7
    }}>
      <img src={laptopImg} alt="about" className="img-fluid" style={{ maxWidth: 180, marginBottom: '1.5rem', borderRadius: 16, boxShadow: '0 2px 16px #0006' }} />
      <h2 style={{
        fontSize: '2.1em',
        fontWeight: 800,
        margin: '0 0 0.7em 0',
        letterSpacing: '0.03em',
        background: 'linear-gradient(90deg, #a259c6 30%, #6a82fb 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textAlign: 'center',
        textShadow: '0 2px 12px #0006'
      }}>
        Know Who <span style={{ color: '#a259c6' }}>I'M</span>
      </h2>
      <Aboutcard />
    </div>
  );
}

  export default About;
