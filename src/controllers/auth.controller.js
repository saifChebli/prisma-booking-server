import prisma from "../utils/prisma.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const register = async (req,res) => {
    try {
        const { name , email , password } = req.body

        // Hash Password
        const hashedPassword = await bcrypt.hash(password , 10)

        // Save / Create a new user

        const user = await prisma.user.create({
            data : { name , email , password : hashedPassword }
        })
        
        res.status(201).json({message : "User successfully created" , user})
    } catch (error) {
        res.status(500).json({message : "Something went wrong" , error : error.message})
    }
}

export const login = async (req,res) => {
    try {
        const { email , password } = req.body

        // If user exist or no 
        const user = await prisma.user.findUnique({ where : { email } })
        if (!user) return res.status(404).json({message : "User not found"})
 
        // Valid / Compare password
        const isValid = await bcrypt.compare(password , user.password)
        if (!isValid) return res.status(401).json({message : "Invalid credentials"})
            
        const token = jwt.sign({userId : user.id} , process.env.JWT_SECRET)

        res.json({token})
    } catch (error) {
        res.status(500).json({message : "Something went wrong" , error : error.message})
    }
}