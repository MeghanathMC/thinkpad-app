import ratelimit from "../config/upstash.js";

 const rateLimiter = async(req,res,next)=>{
    try{
        // usually for production purpose -> we use user_id (we rate limit based on the user_id)
    const {success} = await ratelimit.limit("my-rate-limit");

    // user have hit the rate limited
    if(!success){
        return res.status(429).json({
            message:"Too many requests, Please try again later"
        })
    }
    next();
    }
    catch(error){
        console.error("rate limit error",error);
        next();
    }
}

export default rateLimiter;