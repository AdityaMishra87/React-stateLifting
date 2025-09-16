import './App.css'
import Card from './Components/Card'

function App() {
  // create state
  // manage state
  // change state
  // sabhi child me state ko sync karvadunga
  // const [name, setName] = useState(' ');

  return (
    
     <div>
      {/* <Card title = "Cards1" name={name} setName={setName} />
      <Card title = "Cards2" name ={name} setName = {setName}/> */}
      {/* <p>i am inside parent Component and value of name is {name } </p> */}
      <Card name = " hello dodsto"/>
     </div>
  )
}

export default App
