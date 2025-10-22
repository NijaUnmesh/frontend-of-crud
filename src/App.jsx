import './App.css'
import {Routes,Route} from 'react-router-dom'
import Todo from './pages/Todo'

function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<Todo/>} />
        
     </Routes>
    </>
  )
}

export default App
