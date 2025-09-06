import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import Home2 from "./Home2";

function Home() {

  // Use a key to force React to remount the greeting for animation restart
  const [greetingKey, setGreetingKey] = useState(0);
  const restartButterflyAnimation = () => {
    setGreetingKey(k => k + 1);
  };

  return (
    <section>
      <Container fluid className="home-section" id="home" style={{ minHeight: '100vh', overflow: 'hidden', padding: '0' }}>
        <Particle />
        <Container className="home-content" style={{ paddingTop: '0.5rem', paddingBottom: '0.5rem', width: '100%' }}>
          {/* Floating butterfly greeting in a single line at the top */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '0.5rem', marginTop: '0.5rem' }}>
            <div
              className="butterfly-greeting"
              key={greetingKey}
              onClick={restartButterflyAnimation}
              style={{ cursor: 'pointer', fontSize: '2.1em', gap: '0.3em', minHeight: 'unset', lineHeight: 1, flexWrap: 'nowrap', flexDirection: 'row', display: 'flex', alignItems: 'center' }}
              title="Click to replay animation"
            >
              <span className="butterfly-word" style={{ '--start-x': '-60vw', '--start-y': '60vh', '--mid1-x': '-30vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0s' }}>H</span>
              <span className="butterfly-word" style={{ '--start-x': '60vw', '--start-y': '60vh', '--mid1-x': '30vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.15s' }}>i</span>
              <span style={{ width: '0.3em', display: 'inline-block' }}></span>
              <span className="butterfly-word" style={{ '--start-x': '-60vw', '--start-y': '-60vh', '--mid1-x': '-30vw', '--mid1-y': '-20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.3s' }}>T</span>
              <span className="butterfly-word" style={{ '--start-x': '60vw', '--start-y': '-60vh', '--mid1-x': '30vw', '--mid1-y': '-20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.45s' }}>h</span>
              <span className="butterfly-word" style={{ '--start-x': '-40vw', '--start-y': '40vh', '--mid1-x': '-20vw', '--mid1-y': '10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.6s' }}>e</span>
              <span className="butterfly-word" style={{ '--start-x': '40vw', '--start-y': '40vh', '--mid1-x': '20vw', '--mid1-y': '10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.75s' }}>r</span>
              <span className="butterfly-word" style={{ '--start-x': '-40vw', '--start-y': '-40vh', '--mid1-x': '-20vw', '--mid1-y': '-10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '0.9s' }}>e</span>
              <span className="butterfly-word" style={{ '--start-x': '40vw', '--start-y': '-40vh', '--mid1-x': '20vw', '--mid1-y': '-10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.05s' }}>!</span>
              <span style={{ width: '0.3em', display: 'inline-block' }}></span>
              <span className="wave" role="img" aria-labelledby="wave" style={{ fontSize: '1em' }}>👋🏻</span>
              <span style={{ width: '0.3em', display: 'inline-block' }}></span>
              <span className="butterfly-word" style={{ '--start-x': '-30vw', '--start-y': '60vh', '--mid1-x': '-15vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.2s' }}>I</span>
              <span className="butterfly-word" style={{ '--start-x': '30vw', '--start-y': '60vh', '--mid1-x': '15vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.35s' }}>'</span>
              <span className="butterfly-word" style={{ '--start-x': '-60vw', '--start-y': '30vh', '--mid1-x': '-30vw', '--mid1-y': '15vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.5s' }}>M</span>
              <span style={{ width: '0.3em', display: 'inline-block' }}></span>
              <span className="butterfly-word main-name" style={{ '--start-x': '60vw', '--start-y': '30vh', '--mid1-x': '30vw', '--mid1-y': '15vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.65s' }}>H</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '-60vw', '--start-y': '-30vh', '--mid1-x': '-30vw', '--mid1-y': '-15vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.8s' }}>E</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '60vw', '--start-y': '-30vh', '--mid1-x': '30vw', '--mid1-y': '-15vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '1.95s' }}>M</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '-20vw', '--start-y': '60vh', '--mid1-x': '-10vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.1s' }}>A</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '20vw', '--start-y': '60vh', '--mid1-x': '10vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.25s' }}>N</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '-60vw', '--start-y': '20vh', '--mid1-x': '-30vw', '--mid1-y': '10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.4s' }}>T</span>
              <span style={{ width: '0.3em', display: 'inline-block' }}></span>
              <span className="butterfly-word main-name" style={{ '--start-x': '60vw', '--start-y': '20vh', '--mid1-x': '30vw', '--mid1-y': '10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.55s' }}>K</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '-60vw', '--start-y': '-20vh', '--mid1-x': '-30vw', '--mid1-y': '-10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.7s' }}>U</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '60vw', '--start-y': '-20vh', '--mid1-x': '30vw', '--mid1-y': '-10vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '2.85s' }}>M</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '-10vw', '--start-y': '60vh', '--mid1-x': '-5vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '3s' }}>A</span>
              <span className="butterfly-word main-name" style={{ '--start-x': '10vw', '--start-y': '60vh', '--mid1-x': '5vw', '--mid1-y': '20vh', '--mid2-x': '10vw', '--mid2-y': '0vh', '--mid3-x': '0vw', '--mid3-y': '5vh', '--mid4-x': '0vw', '--mid4-y': '0vh', '--animation-delay': '3.15s' }}>R</span>
            </div>
          </div>
          <Home2 />
        </Container>
      </Container>
    </section>
  );
}

export default Home;
