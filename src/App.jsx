import { useState } from 'react'
import Header from "./Components/Header/Header"
import Hero from "./Components/Hero/Hero"
import About from './Components/About/About'
import Section from './Components/Section/Section'
import Main from './Components/Main/Main'
import './App.css'


function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Section/>
      <Main/>
    </>
  )
}

export default App
