import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif',
      background: '#f4f7fb',
      color: '#222',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1>Welcome to Yash-B React App</h1>

      <h2>Deployment Testing Successful!</h2>

      <p>React application is running successfully.</p>

      <p>Project: yash-b</p>

      <p>Hosting: MilesWeb</p>

      <p>Deployment: GitHub Actions</p>

      <p>Website: react.medisystdata.com</p>
    </div>
  )
}

export default App
