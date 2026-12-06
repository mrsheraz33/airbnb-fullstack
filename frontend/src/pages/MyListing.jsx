import React, { useContext } from 'react'
import {useNavigate} from "react-router-dom"
import { FaArrowLeftLong } from "react-icons/fa6";
import { userDataContext } from '../context/UserContext';
import Card from '../component/Card';
import Seo from '../component/Seo'

function MyListing() {
let {userData} = useContext(userDataContext)
const navigate = useNavigate()

  return (
    <div className='w-[100vw] min-h-[100vh] flex items-center justify-start flex-col gap-[50px] relative px-[20px]'>
 <Seo title="My Listings | Airbnb Clone – Manage Your Properties" description="View, edit, and delete the properties you have listed on Airbnb Clone." />
 <div className='w-[50px] h-[50px] bg-[red] cursor-pointer absolute top-[10%] left-[20px] rounded-full 
        flex items-center justify-center text-2xl' onClick={()=> navigate("/")}>
          <FaArrowLeftLong color='white' />
        </div>

<div className='w-[60%] h-[10%] border-[2px] border-[#908c8c] p-[15px] flex items-center justify-center text-[30px]
rounded-md text-[#613b3b] font-semibold mt-[50px] md:w-[600px] text-nowrap '  >
My Listing
</div>

<div className='w-[100%] h-[90%] flex items-center justify-center gap-[25px] flex-wrap mt-[30px]' >
{userData?.listing?.length ? userData.listing.map((list)=> (
  <Card key={list._id } title={list.title} landMark={list.landMark} city={list.city} image1={list.image1}
  image2={list.image2} image3={list.image3} rent={list.rent} id={list._id} isBooked={list.isBooked} host={list.host} guest={list.guest} ratings={list.ratings}/>
)) : <div className='flex flex-col items-center gap-4'><p className='text-xl'>No listings yet</p><button className='px-6 py-2 bg-red-500 text-white rounded-lg' onClick={()=>navigate("/listing")}>List your home</button></div>}
</div>

    </div>
  )
}

export default MyListing