import Admin from '../Models/Adminmodels.js'
import jwt from 'jsonwebtoken'
export const Addadmin=async (req,res)=>{
        console.log("working")
        const role=req.user.role.trim().toLowerCase()
        if(role!=="manager"){
            return res.status(403).json({success:false,message:"only manager can add admin"})
        }
        try{
            console.log("working")
            let user=new Admin(req.body)
            await user.save()
            res.status(201).json({success:true,message:"Data added"})
        }
        catch(err){
            res.status(500).json({success:false,message:"server error"})
        }
}
export const get_admin=async (req,res)=>{
    try{
        let data=await Admin.find()
        if(!data){
            console.log("No data found")
        }
      
        res.status(201).json({success:true,data})
    }
    catch(err){
        res.status(500).json({success:false,message:"server error"})
    }
}
export const check_admin=async (req,res)=>{
    try{
        console.log("Verify_working")
        const {email,password}=req.body
        const isemail=await Admin.findOne({email:email})
        const ispassword=await Admin.findOne({password:password})
        const name=isemail.name
        console.log(name)
        if(!isemail){
            return res.json({success:false})
        }
        if(!ispassword){
            return res.json({success:false})
        }
          const payload={
            userid:isemail._id,
        }
        const authtoken=jwt.sign(payload,"secret_ecom")
         res.status(201).json({success:true,name,authtoken})
    }
    catch(err){
        res.status(500).json({success:false})
    }
}
export const check_email=async (req,res)=>{
    try{
        const {email}=req.body
       
        const isemail=await Admin.findOne({email:email})
        
         console.log(isemail)
        if(isemail){
            return res.json({success:true})
        }
        return res.json({success:false})
    }
    catch(err){
        console.log(err)
    }
}
export const new_password=async (req,res)=>{
    try{
        const {email,password}=req.body
        const id=await Admin.findOne({email:email})
        console.log(id)
        if(id){
            await Admin.findOneAndUpdate({email},{password},{new:true})
            return res.json({success:true})
        }
        return res.status(200).res.json({success:true})
    }
    catch(err){
        console.log(err)
    }
}
export const deleteadmin=async(req,res)=>{
    const role=req.user.role.trim().toLowerCase()

    if(role!=="manager"){
        return res.status(401).json({success:false,message:"only manager can delete admin"})
    }
    try{
        const {id}=req.params
        console.log(id)
        const data=await Admin.findByIdAndDelete(id)
        if(!data){
          return  res.status(400).json({msuccess:false,message:"id not found"})
        }
        res.status(200).json({success:true,message:"admin deleted"})
    }
    catch(err){
        console.log(err)
    }
}