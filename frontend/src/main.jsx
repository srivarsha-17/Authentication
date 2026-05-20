import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Signup from '../Components/Signup.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Login from '../Components/Login.jsx'
import 'react-toastify/ReactToastify.css'
import MainPage from '../Components/MainPage.jsx'



const router = createBrowserRouter([
  {
    path: '/',
    element : <MainPage/>
  },

  {
    path : '/login',
    element : <Login/>
  },
  {
    path:'/signup',
    element : <Signup/>
  },
  // {
  //   path : '/home',
  //   element : <Home/>
  // }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>
)
