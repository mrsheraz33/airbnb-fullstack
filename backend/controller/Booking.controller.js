import Booking from "../models/Booking.model.js"
import Listing from "../models/listing.model.js"
import User from "../models/userModel.js"

export const createBooking = async (req,res)=>{
    try {
       let {id} = req.params 
        let {checkIn , checkOut}= req.body
       if(new Date(checkIn) >= new Date(checkOut)){
return res.status(400).json({message:"Invalid checkIn/checkOut date"})
       }
        const listing = await Listing.findOneAndUpdate(
             { _id: id, isBooked: false },
             { $set: { isBooked: true, guest: req.userId } },
             { new: true }
        )
        if(!listing) return res.status(400).json({message:"listing is not found or already booked"})

        const millisecondsPerDay = 24 * 60 * 60 * 1000
        const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / millisecondsPerDay)
        if (nights <= 0) return res.status(400).json({message:"Invalid checkIn/checkOut date"})
        const tax = listing.rent * nights * 0.07
        const charge = listing.rent * nights * 0.07
        const totalRent = (listing.rent * nights) + tax + charge
       let booking = await Booking.create({
        checkIn,
        checkOut,
        host:listing.host,
        guest:req.userId,
        listing:listing._id,
        totalRent
       })
       await booking.populate("host", "email")
let user = await User.findByIdAndUpdate(req.userId,{$push:{booking:listing._id}} , {new:true})
if(!user){
         await Listing.findByIdAndUpdate(id, { $set: { isBooked: false }, $unset: { guest: 1 } })
         await Booking.findByIdAndDelete(booking._id)
        return res.status(400).json({message:"user is not found"})
}
 return res.status(201).json(booking)
    } catch (error) {
            return res.status(500).json({ message: `Booking error ${error}` })
    }
}


export const cancelBooking = async (req,res)=>{
        try {
          let {id} = req.params
          let listing = await Listing.findById(id)
          if (!listing) return res.status(404).json({message:"listing not found"})
          const isGuest = listing.guest?.toString() === req.userId
          const isHost = listing.host.toString() === req.userId
          if (!isGuest && !isHost) {
                return res.status(403).json({message:"You are not allowed to cancel this booking"})
          }
          const guestId = listing.guest
          await Listing.findByIdAndUpdate(id, {$set:{isBooked:false}, $unset:{guest:1}})
          await Booking.deleteMany({ listing: id })
          let user= await User.findByIdAndUpdate(guestId, {$pull: {booking: listing._id}}, {new:true})
          if(!user){
                return res.status(400).json({message : "User is not found"})
          }

           return res.status(200).json({message : "Booking cancel!"})

        } catch (error) {
             return res.status(500).json({ message: `Booking cancel ${error}` })    
        }
}