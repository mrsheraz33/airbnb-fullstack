import React, { useContext } from 'react'
import Signup from './pages/Signup'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Listing from './pages/Listing'
import Listing2 from './pages/Listing2'
import Listing3 from './pages/Listing3'
import { userDataContext } from './context/UserContext'
import MyListing from './pages/MyListing'
import ViewCard from './pages/ViewCard'
import MyBooking from './pages/MyBooking'
import Booked from './pages/Booked'
import {ToastContainer} from "react-toastify"
import Seo from './component/Seo'

const NotFound = () => (
  <div className='w-[100vw] h-[100vh] flex flex-col items-center justify-center gap-4'>
    <Seo title="Page Not Found | Airbnb Clone" description="The page you are looking for does not exist." />
    <h1 className='text-3xl font-semibold'>404 - Page Not Found</h1>
  </div>
)

const App = () => {
const {userData, loading} = useContext(userDataContext)
  if (loading) return <div className='w-[100vw] h-[100vh] flex items-center justify-center'>Loading...</div>
  return (
    <div>
      <ToastContainer/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/signup' element={userData ? <Navigate to="/" /> : <Signup/>}/>
  <Route path='/login' element={userData ? <Navigate to="/" /> : <Login/>}/>
  <Route path='/listing'
   element={userData ? <Listing/> : <Navigate to={"/"}/> }/>
  <Route path='/listing2'
   element={userData  ? <Listing2/> : <Navigate to={"/"}/> }/>
  <Route path='/listing3'
   element={userData  ? <Listing3/> : <Navigate to={"/"}/> }/>
    <Route path='/mylisting'
   element={userData  ? <MyListing/> : <Navigate to={"/"}/> }/>
       <Route path='/viewcard'
   element={userData  ? <ViewCard/> : <Navigate to={"/"}/> }/>
          <Route path='/mybooking'
   element={userData  ? <MyBooking/> : <Navigate to={"/"}/> }/>
          <Route path='/booked'
   element={userData  ? <Booked/> : <Navigate to={"/"}/> }/>
  <Route path='*' element={<NotFound/>}/>

</Routes>

    </div>
  )
}

export default App