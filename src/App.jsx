import { useEffect, useState } from 'react'
import './App.css'
import Background from './Components/Background/Background';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';

function App() {
  let heroData=[
    {text1:'Dive into ',text2:'What you Love'},
    {text1:'Indulge',text2:'your passions'},
    {text1:'Give in to',text2:'your passion'}
  ]
  let [heroCount,setHeroCount]=useState(0)
  let [playStatus,setPlayStatus]=useState(false);
  useEffect(()=>{
    let counterid=setInterval(() => {
      setHeroCount((prevCount)=>{return prevCount===2?0:prevCount+1})
    }, 3000);
    return ()=>clearInterval(counterid)
  },[])
  return (
    <>
      <Background heroCount={heroCount} playStatus={playStatus} />
      <Navbar />
      <Hero 
          heroData={heroData[heroCount]}
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          playStatus={playStatus}
          setPlayStatus={setPlayStatus}
      />
    </>
  )
}

export default App
