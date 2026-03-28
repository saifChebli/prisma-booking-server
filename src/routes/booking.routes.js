import express from 'express'
import { createBooking, getBookings } from '../controllers/booking.controller.js'
import { authProtect } from '../middleware/auth.js'


const router = express.Router()


router.post('/create' , authProtect  , createBooking)
router.get('/' , authProtect , getBookings)




export default router