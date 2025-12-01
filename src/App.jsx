import React from 'react'
import {ToastContainer,toast} from "react-toastify"
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from './Home'
import Library from './Library'
import Profile from './Profile'
import Stats from './Stats'
import Stories from './Stories'
import Write from './Write'
import Sidebar from './Sidebar'

function App(){
return(
    <div>
         <BrowserRouter>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/library' element={<Library/>}/>
            <Route path='/profile' element={<Profile/>}/>
            <Route path='/stats' element={<Stats/>}/>
            <Route path='stories' element={<Stories/>}/>
            <Route path='write' element={<Write/>}/>
            <Route path='sidebar' element={<Sidebar/>}/>
         </Routes>
         </BrowserRouter>
    </div>
)
}

export default App