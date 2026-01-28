import jwt from "jsonwebtoken"
import Admin from '../Models/Adminmodels.js'
export const authmiddleware=async(req,res,next)=>{
    const authheader=req.headers.authorization
    if(!authheader){
        return res.status(401).json({success:true,message:"token missing"})
    }
    const token=authheader.split(" ")[1]
    try{
        const decoded=jwt.verify(token,"secret_ecom")
        
        const admin=await Admin.findById(decoded.userid)
        if (!admin) {
            return res.status(401).json({ message: "Admin not found" });
        }
        req.user={
             userid: decoded.userid,
            role: admin.role
        }
        next()
    }
    catch(err){
      
        return res.status(401).json({ message: "Invalid token" });
    }
}