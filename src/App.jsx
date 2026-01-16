import {useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import video1 from '/MGE_STATUS.mp4'
import video2 from '/MGEStatus3.mp4'
import video3 from '/MGE23.mp4'
import video4 from '/absoluteTerritory.mp4'
import video5 from '/EmoWhat.mp4'
function MyServise({ onClose }){
  return (
    <>
    <div className="UpWindow">
      <div className="Window">
        <h1>pay attention to</h1>
        <p>Благодаря определённым техническим возможностям я публикую здесь материалы, которые могут быть восприняты человеком. Их чтение необязательно и не предполагает никаких ожиданий. Если вы продолжаете — считается, что вы сделали это сознательно.</p>
        <p>Due to certain technical capabilities, I publish material here that can be understood by humans. Reading them is optional and does not imply any expectations. If you continue, it is assumed you did so intentionally.</p>
        <button onClick={onClose}>Я осознаю тяжесть этого выбора(I understand the gravity of this choice.)</button>
      </div>
  </div>
    </>
  )
}


function HeyIUnderstandThatYouSeeMe(){
  const videos = [video1, video2, video3, video4, video5]
  const randomVideo = videos[Math.floor(Math.random() * videos.length)]

  return(
    
<>

<div className='chat'>
   <video width="1080" height="1080" autoPlay loop>
    <source src={randomVideo} type="video/mp4" />
   </video>
</div>

</>

  )

}

function App() {
  const [showPopup, setShowPopup] = useState(true)
  
  return (
    <>
      {showPopup && <MyServise onClose={() => setShowPopup(false)} />}
  {!showPopup && (
    <div>
      <HeyIUnderstandThatYouSeeMe />
    </div>
  )}
    </>
  )
}


export default App
