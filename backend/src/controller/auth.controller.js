import { User } from '../models/user.model.js';

export const authCallback=async(req,res,next)=>{
    try {
        const {id,firstName,lastName,imageUrl}=req.body;
        // console.log(req.body);
        const user=await User.findOne({clerkId:id})
        if(!user){
            const user=new User({
                clerkId:id,
                fullName:`${firstName} ${lastName}`,
                imageUrl
            })
            await user.save()
        }
        res.status(200).json({success:true})
    } catch (error) {
        console.log('Error in the auth callback',error)
        next(error)        
    }
}