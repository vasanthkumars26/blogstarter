
import './App.css'
import Blogs from './components/Blogs'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Login from './components/Login'
import Signup from './components/Signup'


function App() {

  return (
   <div>
    <BrowserRouter>
    <Navbar/>
      <Routes>

        <Route path='/' element={<Home/>} />
        <Route path='/blogs' element={<Blogs/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />

      </Routes>
      <Footer/>
    </BrowserRouter>
   </div>
  )
}

export default App
