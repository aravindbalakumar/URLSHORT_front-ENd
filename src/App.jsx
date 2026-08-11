
import './App.css'
import URLShortForm from './Component/URLShortForm'
import URLShortRedirect from './Component/URLRedirect';
import {BrowserRouter,Route, Routes} from 'react-router-dom'

function App() {

 return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<URLShortForm/>}/>
      <Route path="/:shortURL" element={<URLShortRedirect/>}/>
    </Routes>
    </BrowserRouter>
    
      
    </>
  )
}

export default App
