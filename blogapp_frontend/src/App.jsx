
import './App.css'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from './components/Home'
import Registration from './components/Registration'
import ViewAllUser from './components/ViewAllUser'
import EditUser from './components/EditUser'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Blog from './components/Blog'
import ViewAllBlog from './components/ViewAllBlog'

function App() {
 

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path = "/" element = {<Home/>}/>
        <Route path = "/register" element = {<Registration/>}/>
        <Route path = "/viewAllUser" element = {<ViewAllUser/>}/>
        <Route path = "/updateUser/:id" element = {<EditUser/>}/>
        <Route path = "/login" element = {<Login/>}/>
        <Route path = "/navbar" element = {<Navbar/>}/>
        <Route path = "/addblog" element = {<Blog/>}/>
        <Route path = "/viewallblog" element = {<ViewAllBlog/>}/>
       
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
