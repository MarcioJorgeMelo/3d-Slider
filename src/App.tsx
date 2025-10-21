import type React from 'react'
import './App.css'

function App() {
  return (
    <div className='banner'>
      <div className='slider' style={{ "--quantity": 10 } as React.CSSProperties}>
        <div className='item' style={{ "--position": 1 } as React.CSSProperties}>
          <img src="images/dragon_1.jpg" alt="Card de Dragão" /> 
        </div>
        <div className='item' style={{ "--position": 2 } as React.CSSProperties}>
          <img src="images/dragon_2.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 3 } as React.CSSProperties}>
          <img src="images/dragon_3.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 4 } as React.CSSProperties}>
          <img src="images/dragon_4.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 5 } as React.CSSProperties}>
          <img src="images/dragon_5.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 6 } as React.CSSProperties}>
          <img src="images/dragon_6.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 7 } as React.CSSProperties}>
          <img src="images/dragon_7.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 8 } as React.CSSProperties}>
          <img src="images/dragon_8.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 9 } as React.CSSProperties}>
          <img src="images/dragon_9.jpg" alt="Card de Dragão"/>
        </div>
        <div className='item' style={{ "--position": 10 } as React.CSSProperties}>
          <img src="images/dragon_10.jpg" alt="Card de Dragão"/>
        </div>
      </div>

      <div className='content'>
        <h1 data-content="CSS ONLY">CSS ONLY</h1>

        <div className='author'>
          <h2>Márcio Jorge DEV</h2>
          <p><b>Front-end Developer</b></p>
          <p>
            Visit my portfolio to more projects!
          </p>
        </div>

        <div className='model'/>
      </div>
    </div>
  )
}

export default App
