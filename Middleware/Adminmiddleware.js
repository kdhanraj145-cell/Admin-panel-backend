import { validationResult } from "express-validator";

export const adminvalidate=(req,res,next)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({success:true,errors:errors.array()})
    }
    next()
}