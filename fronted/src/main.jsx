import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter,Route , createRoutesFromElements} from 'react-router-dom'
import Layout from './component/Layout.jsx'
import Home from './Home.jsx'
import Course from './course/Course.jsx'
import Singup from './component/Singup.jsx'
 const router = createBrowserRouter(
createRoutesFromElements(
  <Route path='/' element={<Layout/>} >
<Route   index element={<Home/>} />     
<Route path='/Course' element={<Course/>}/>
<Route path='/Singup' element={<Singup/>}/>
  </Route>
)


 )
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router} />
  </StrictMode>,
)
