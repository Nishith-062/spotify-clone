import { clerkClient } from "@clerk/express";

export const ProtectRoute=async (req,res,next) => {

    if(!req.auth.userId){
        
        return res.status(401).json({message:'User is not authorized'})
    }    
    next()
}

export const requireAdmin=async (req,res,next) => {
    

    let email=await clerkClient.users.getUser(req.auth.userId)
    email=email.emailAddresses[0].emailAddress
    

    const isAdmin=process.env.ADMIN===email

    if(!isAdmin){
        return res.status(403).json({message:"user is not authorized"})
    }

    next()
    
}