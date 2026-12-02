import mongoose from "mongoose";
import User from "./userModel.js";

const listingSchems = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
      guest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      
    },
    image1: {
        type: String,
        required: true
    },
    image2: {
        type: String,
        required: true
    },
    image3: {
        type: String,
        required: true
    },
    rent: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    landMark: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    ratings:{
        type:Number,
        min:0,
        max:5,
        default:0

    },
    ratingsCount: {
        type: Number,
        default: 0,
        min: 0
    },
    ratedBy: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        rating: {
            type: Number,
            required: true,
            min: 0,
            max: 5
        }
    }],
    isBooked: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true })


const Listing = mongoose.model("Listing", listingSchems)

export default Listing