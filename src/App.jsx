import {useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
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
  return(
    
<>

<header className='navBar'>
  <div className='logo'>TEST</div>
  <nav className='nav-link'>
    <a href="I.html">About me</a>
    <a href = "#">Blog</a>
    <a href = "#">all</a>

  </nav>

  
  </header> 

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
