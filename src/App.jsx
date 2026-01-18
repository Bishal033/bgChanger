import { useState } from 'react'
function App() {
  const [bgColor, setBgColor] = useState('red');

  return (
    <>
    <div className="w-full h-screen duration-200 center flex items-center justify-center"
      style={{backgroundColor: bgColor}}>
        <div className="fixed flex flex-wrap justify-center bottom-12 insrt-x-0 px-5 bg-white/30 py-5 rounded-xl shadow-lg gap-7 align-center">
          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('red')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg cursor-pointer"
            style={{backgroundColor:"red"}}
            >Red</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl ">
          <button 
          onClick={() => setBgColor('green')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg cursor-pointer"
            style={{backgroundColor:"green"}}
            >Green</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('blue')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg cursor-pointer"
            style={{backgroundColor:"blue"}}
            >Blue</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('yellow')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg cursor-pointer"
            style={{backgroundColor:"yellow"}}
            >Yellow</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('purple')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg  cursor-pointer"
            style={{backgroundColor:"purple"}}
            >Purple</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button
          onClick={() => setBgColor('orange')} 
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg cursor-pointer"
            style={{backgroundColor:"orange"}}
            >Orange</button>  
          </div>

          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('pink')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg   cursor-pointer"
            style={{backgroundColor:"pink"}}
            >Pink</button>  
          </div>


          <div className="flex flex-wrap justify-center gap-4 shadow-lg bg-white px-3 py-4 rounded-xl">
          <button 
          onClick={() => setBgColor('brown')}
            className="outline-none px-4 py-2 rounded-lg font-semibold text-white shadow-lg  cursor-pointer"
            style={{backgroundColor:"brown"}}
            >Brown</button>  
          </div>
    </div>
    </div>
    </>
  )
}

export default App
