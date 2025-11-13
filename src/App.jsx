import React from 'react'
import Navbar from './component/Navbar'
import HeroCenter from './component/HeroCenter'
import PerfumeShowcase from './component/PerfumeShowcase'
import MovingText from './component/MovingText'
import Text from './component/Text'
import Card from './component/Card'
import TextBottom from './component/TextBottom'
import VideoCards from './component/VideoCards'
import Footer from './component/Footer'
import CustomCursor from './component/CoustomCursor'


const App = () => {
  return (
    <div className="bg-[#040306]">
      <CustomCursor/>
      <Navbar />

      {/* Hero section */}
      <HeroCenter bgImage="/images/your-center-art.png" />

      {/* Perfume showcase just below HeroCenter */}
      <PerfumeShowcase />
      <MovingText/>
      <Text/>
      <Card/>
      <TextBottom/>
      <VideoCards/>
     <Footer/>

    </div>
  )
}

export default App
