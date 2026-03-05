import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <img src="/src/images/me.png" className="profile-img"></img>
        <div className="top">
          <h1>Guariño Torres</h1>
          <h2>Frontend Developer</h2>
          <a className="link" href="index.html">Portfolio link here</a>
        </div>
        <div className="buttons">
          <a href="index.html">
            <button className="email"><i class="fa-solid fa-envelope btn-icon"></i>Email</button>
          </a>
          <a href="index.html">
            <button className="linkedIn"><i class="fa-brands fa-linkedin btn-icon"></i>LinkedIn</button>
          </a>
        </div>
        <div className="about">
          <h2 className="tl">About</h2>
          <p className="text">I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
        </div>
        <div className="interests">
          <h2 className="tl">Interests</h2>
          <p className="text">Computer Games. Manga. Manhwa. Books. Motorcycle Rider. Nature lover. Pop culture. Sweets. Steak. Chicken.</p>
        </div>
        <footer>
          <a href="index.html">
            <i class="fa-brands fa-square-twitter icons"></i>
          </a>
          <a href="index.html">
            <i class="fa-brands fa-square-facebook icons"></i>
          </a>
          <a href="index.html">
            <i class="fa-brands fa-square-instagram icons"></i>
          </a>
          <a href="index.html">
            <i class="fa-brands fa-square-github icons"></i>
          </a>
        </footer>
      </div>
    </>
  )
}

export default App
