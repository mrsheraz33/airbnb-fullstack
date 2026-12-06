import React, { useContext } from 'react'
import Nav from '../component/Nav'
import { listingData } from '../context/ListingContext'
import Card from '../component/Card'
import Seo from '../component/Seo'

const Home = () => {
  let { addnewlistingData} = useContext(listingData)

  return (
    <div>
      <Seo title="Airbnb Clone | Find Your Perfect Stay – Rent Homes, Villas & Rooms" description="Browse verified homes, villas, farmhouses, and rooms for rent. Book unique stays with real photos and honest ratings." />
      <Nav/>
    <div className='w-[100vw] h-[77vh] flex items-center justify-center gap-[25px] flex-wrap mt-[250px]
    md:mt-[180px]'>
{addnewlistingData.map((list)=> (
  <Card key={list._id } title={list.title} landMark={list.landMark} city={list.city} image1={list.image1}
  image2={list.image2} image3={list.image3} rent={list.rent} id={list._id} ratings={list.ratings} isBooked={list.isBooked} host={list.host} guest={list.guest} />
))}
    </div>
    </div>
  )
}

export default Home