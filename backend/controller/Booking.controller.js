import mongoose from "mongoose"
import Booking from "../models/Booking.model.js"
import Listing from "../models/listing.model.js"
import User from "../models/userModel.js"

const parseBookingDates = (checkIn, checkOut) => {
    if (typeof checkIn !== "string" || typeof checkOut !== "string") return null
    if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) return null

    const checkInDate = new Date(`${checkIn}T00:00:00.000Z`)
    const checkOutDate = new Date(`${checkOut}T00:00:00.000Z`)
    if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) return null
    if (checkInDate.toISOString().slice(0, 10) !== checkIn || checkOutDate.toISOString().slice(0, 10) !== checkOut) {
        return null
    }

    const today = new Date().toISOString().slice(0, 10)
    if (checkIn < today || checkOut <= checkIn) return null

    const nights = (checkOutDate - checkInDate) / (24 * 60 * 60 * 1000)
    return { checkIn: checkInDate, checkOut: checkOutDate, nights }
}

export const createBooking = async (req, res) => {
    let reservedListing
    let createdBooking
    let userBookingAdded = false

    try {
        const { id } = req.params
        const dates = parseBookingDates(req.body?.checkIn, req.body?.checkOut)
        if (!dates) {
            return res.status(400).json({ message: "Check-in and check-out must be valid future dates, with check-out after check-in" })
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid listing id" })
        }

        const user = await User.findById(req.userId)
        if (!user) return res.status(404).json({ message: "User not found" })

        reservedListing = await Listing.findOneAndUpdate(
            { _id: id, isBooked: false },
            { $set: { isBooked: true, guest: req.userId } },
            { new: true }
        )

        if (!reservedListing) {
            const listing = await Listing.findById(id)
            if (!listing) return res.status(404).json({ message: "Listing not found" })
            if (listing.host.toString() === req.userId) {
                return res.status(403).json({ message: "You cannot book your own listing" })
            }
            return res.status(409).json({ message: "Listing is already booked" })
        }

        if (reservedListing.host.toString() === req.userId) {
            await Listing.findOneAndUpdate(
                { _id: id, guest: req.userId },
                { $set: { isBooked: false }, $unset: { guest: 1 } }
            )
            reservedListing = null
            return res.status(403).json({ message: "You cannot book your own listing" })
        }

        const subtotal = reservedListing.rent * dates.nights
        const totalRent = Number((subtotal * 1.14).toFixed(2))
        if (!Number.isFinite(totalRent) || totalRent <= 0) {
            throw new Error("Listing rent must produce a valid booking total")
        }

        createdBooking = await Booking.create({
            checkIn: dates.checkIn,
            checkOut: dates.checkOut,
            host: reservedListing.host,
            guest: req.userId,
            listing: reservedListing._id,
            totalRent
        })
        await createdBooking.populate("host", "email")

        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            { $addToSet: { booking: reservedListing._id } },
            { new: true }
        )
        if (!updatedUser) throw new Error("User not found while saving booking")
        userBookingAdded = true

        return res.status(201).json(createdBooking)
    } catch (error) {
        if (reservedListing) {
            try {
                if (userBookingAdded) {
                    await User.findByIdAndUpdate(req.userId, { $pull: { booking: reservedListing._id } })
                }
                if (createdBooking) await Booking.findByIdAndDelete(createdBooking._id)
                await Listing.findOneAndUpdate(
                    { _id: reservedListing._id, guest: req.userId },
                    { $set: { isBooked: false }, $unset: { guest: 1 } }
                )
            } catch (rollbackError) {
                console.error("Booking rollback failed:", rollbackError)
            }
        }
        console.error("Booking creation failed:", error)
        return res.status(500).json({ message: "Unable to create booking" })
    }
}

export const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid listing id" })
        }

        const listing = await Listing.findById(id)
        if (!listing) return res.status(404).json({ message: "Listing not found" })
        const isGuest = listing.guest?.toString() === req.userId
        const isHost = listing.host.toString() === req.userId
        if (!isGuest && !isHost) {
            return res.status(403).json({ message: "You are not allowed to cancel this booking" })
        }
        if (!listing.isBooked || !listing.guest) {
            return res.status(404).json({ message: "Booking not found" })
        }

        const guestId = listing.guest
        const user = await User.findByIdAndUpdate(guestId, { $pull: { booking: listing._id } }, { new: true })
        if (!user) return res.status(404).json({ message: "Booking guest not found" })

        await Booking.deleteMany({ listing: listing._id, guest: guestId })
        await Listing.findOneAndUpdate(
            { _id: listing._id, guest: guestId },
            { $set: { isBooked: false }, $unset: { guest: 1 } }
        )

        return res.status(200).json({ message: "Booking cancelled" })
    } catch (error) {
        console.error("Booking cancellation failed:", error)
        return res.status(500).json({ message: "Unable to cancel booking" })
    }
}

export { parseBookingDates }
