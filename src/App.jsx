
import './App.css'
import Batsman from './batsman' 
function App() {
  function handleClick(){
    alert('I am clicked')
  }

  const handleClick3 =()=>{
  alert('clicked 3')
  }

  const addHandle = (num)=>{
    const newNUmber = num + 5;
    alert(newNUmber)
  }

  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>
     <button onClick={handleClick}> Click ME</button>
    <button onClick={handleClick3}>Click 3</button>
    <button onClick={()=>addHandle (10) }>add 5</button>
     
    </>
  )
}

export default App
