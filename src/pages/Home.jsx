import React from 'react'
import Hero from '../components/Hero';
import Technologies from '../components/Technologies'
import Experience from '../components/Experience'

const Home = () => {
  return (
    <div>
       <Hero />
      {/* <About /> */}
      <Technologies />
      <Experience />
      {/* <Project /> */}
    </div>
  )
}

export default Home
