import { useState } from 'react'
import { skills } from './data'
import './App.css'

function App() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    // Loop back to start if at the end
    setIndex((prevIndex) => (prevIndex + 1) % skills.length);
  };

  const handleBack = () => {
    // Loop to end if at the start
    setIndex((prevIndex) => (prevIndex - 1 + skills.length) % skills.length);
  };

  const currentSkill = skills[index];

  return (
    <div className="card">
      <header>
        <h1>10 Things that Require Zero Talent</h1>
        <p className="subtitle">by Quiambao Calvin Jared</p>
      </header>

      <div className="content">
        <img src={currentSkill.image} alt={currentSkill.skill} />
        <h2>{currentSkill.skill}</h2>
        <p className="description">{currentSkill.description}</p>
      </div>

      <div className="button-group">
        <button onClick={handleBack}>BACK</button>
        <button onClick={handleNext}>NEXT</button>
      </div>
    </div>
  )
}

export default App