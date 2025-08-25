import ratelimit from "../config/upstash.js";


const rateLimiter = async (req,res,next) =>{
    try {
        const {success} = await ratelimit.limit("my-rate-limit") //in the identifer you have to pass the id for verification and so the ratelimit will be for a specific user on the specific page so other users dont get rate limited because of one user
        if(!success){
            return res.status(429).json({message:"Too many requests"})
        }
        
        next();
    } catch (error) {
        console.log(error);
        next(error)
    }



}

export default rateLimiter;