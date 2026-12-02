import uploadOncloudinary from "../config/cloudinary.js";
import Listing from "../models/listing.model.js";
import User from "../models/userModel.js";
import Booking from "../models/Booking.model.js";


export const addListing = async (req, res) => {
    try {
        let host = req.userId;
        let { title, description, rent, city, landMark, category } = req.body
        if (![title, description, rent, city, landMark, category].every(value => String(value || "").trim())) {
            return res.status(400).json({ message: "Title, description, rent, city, landmark, and category are required" })
        }
        if (!Number.isFinite(Number(rent)) || Number(rent) <= 0) {
            return res.status(400).json({ message: "Rent must be a positive number" })
        }
        if (!req.files?.image1?.[0] || !req.files?.image2?.[0] || !req.files?.image3?.[0]) {
            return res.status(400).json({ message: "image1, image2, and image3 are required" })
        }
        const serverUrl = `${req.protocol}://${req.get("host")}`
        let image1 = await uploadOncloudinary(req.files.image1[0].path, serverUrl)
        let image2 = await uploadOncloudinary(req.files.image2[0].path, serverUrl)
        let image3 = await uploadOncloudinary(req.files.image3[0].path, serverUrl)

        let listing = await Listing.create({
            title,
            description,
            rent,
            city,
            landMark,
            category,
            image1,
            image2,
            image3,
            host
        })

        let user = await User.findByIdAndUpdate(host, { $push: { listing: listing._id } }, { new: true })

        if (!user) {
            return res.status(400).json({ message: `User not found!` })
        }

        return res.status(201).json(listing)


    } catch (error) {
        return res.status(500).json({ message: error.message || "Unable to add listing" })
    }
}

export const getListing = async (req, res) => {
    try {
        let listing = await Listing.find().sort({ createdAt: -1 })
        return res.status(200).json(listing)
    } catch (error) {
        return res.status(500).json({ message: `Get listing error ${error}` })
    }
}


export const findListing = async (req, res) => {
    try {
        let { id } = req.params
        let listing = await Listing.findById(id)
        if (!listing) {
            return res.status(404).json({ message: "listing not found" })
        }
        return res.status(200).json(listing)
    } catch (error) {
        return res.status(404).json({ message: `findinglisting error ${error}` })
    }
}

export const updateListing = async (req, res) => {
    try {
        let { id } = req.params;
        const listing = await Listing.findById(id)
        if (!listing) return res.status(404).json({ message: "listing not found" })
        if (listing.host.toString() !== req.userId) {
            return res.status(403).json({ message: "You are not allowed to update this listing" })
        }

        let { title, description, rent, city, landMark, category } = req.body
        const updateObj = {
            title,
            description,
            rent,
            city,
            landMark,
            category,
        }
        const serverUrl = `${req.protocol}://${req.get("host")}`
        if (req.files?.image1?.[0]) updateObj.image1 = await uploadOncloudinary(req.files.image1[0].path, serverUrl)
        if (req.files?.image2?.[0]) updateObj.image2 = await uploadOncloudinary(req.files.image2[0].path, serverUrl)
        if (req.files?.image3?.[0]) updateObj.image3 = await uploadOncloudinary(req.files.image3[0].path, serverUrl)
        const updatedListing = await Listing.findByIdAndUpdate(id, updateObj, { new: true })

        return res.status(201).json(updatedListing)
    } catch (error) {
        return res.status(500).json({ message: `updatelisting error ${error}` })
    }
}


export const deleteListing = async (req, res) => {
    try {
        let { id } = req.params
        let listing = await Listing.findById(id)
        if (!listing) return res.status(404).json({ message: "listing not found" })
        if (listing.host.toString() !== req.userId) {
            return res.status(403).json({ message: "You are not allowed to delete this listing" })
        }
        await Listing.findByIdAndDelete(id)
        let user = await User.findByIdAndUpdate(listing.host, { $pull: { listing: listing._id } }, { new: true })
        if (!user) {
            return res.status(200).json({ message: "User not found" })
        }
        return res.status(200).json({ message: "deleting listing successfully" })
    } catch (error) {
        return res.status(500).json({ message: `deletinglisting error ${error}` })
    }
}


export const ratingListing = async (req, res) => {
    try {
        let { id } = req.params
        let { ratings } = req.body
        const rating = Number(ratings)
        if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 0 and 5" })
        }
        let listing = await Listing.findById(id)
        if (!listing) {
            return res.status(404).json({ message: "listing not found" })
        }
        const booked = await Booking.exists({ listing: id, guest: req.userId })
        if (!booked) {
            return res.status(403).json({ message: "You must book this listing before rating it" })
        }
        const previousIndex = listing.ratedBy.findIndex(entry => entry.user.toString() === req.userId)
        if (previousIndex >= 0) {
            const count = Math.max(listing.ratingsCount, 1)
            const previousRating = listing.ratedBy[previousIndex].rating
            listing.ratings = ((listing.ratings * count) - previousRating + rating) / count
            listing.ratedBy[previousIndex].rating = rating
        } else {
            const count = listing.ratingsCount || 0
            listing.ratings = ((listing.ratings * count) + rating) / (count + 1)
            listing.ratingsCount = count + 1
            listing.ratedBy.push({ user: req.userId, rating })
        }
        await listing.save()

        return res.status(200).json({ ratings: listing.ratings })

    } catch (error) {
        return res.status(500).json({ message: `ratingListing error ${error}` })
    }
}


export const search = async (req, res) => {
    try {
        const { query } = req.query
        if (!query) {
            return res.status(400).json({ message: "search query is required" })
        }

        const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        const listing = await Listing.find({
            $or: [
                { landMark: { $regex: escapedQuery, $options: "i" } },
                { city: { $regex: escapedQuery, $options: "i" } },
                { title: { $regex: escapedQuery, $options: "i" } },
            ],
        }); 

        return res.status(200).json(listing)

    } catch (error) {
        return res.status(500).json({ message: `searching error ${error}` })
    }
}




