import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Footer from './components/footer'
import Signup from './components/Signup'
import Home from './components/Home'
import Login from './components/login'
import Dashboard from './components/Dashboard'
import Tasks from './components/Tasks'
import Projects from './components/Projects'
import Analytics from './components/analytics'
import Notifications from './components/Notifications'
import Assistant from './components/Assistant'
import Settings from './components/Settings'
function App() {
  return (

    <BrowserRouter>
    
    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup />}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/tasks" element={<Tasks/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/analytics" element={<Analytics/>}/>
      <Route path="/notifications" element={<Notifications />}/>
      <Route path='/assistant' element={<Assistant />}/>
      <Route path='/settings' element={<Settings/>}/>
    </Routes>
    
    </BrowserRouter>
       
  );
}

export default App;
