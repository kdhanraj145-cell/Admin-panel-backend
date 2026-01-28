import Employee from '../Models/Employee.js'

export const employeedata=async(req,res)=>{
    try{
        const imageurl=req.file ?
        `http://localhost:4000/employee_img/${req.file.filename}`
        :""
        const employee=new Employee({
            name:req.body.name,
            email:req.body.email,
            role:req.body.role,
            Specilization:req.body.Specilization,
            image:imageurl
        })
        console.log("working")
        await employee.save()
        res.status(201).json({success:true,message:'Data added'})
    }
    catch(err){
        if(err.code===11000){
            res.status(400).json({success:false,message:"Email already exists"})
        }
        res.status(500).json({success:false,message:err.message})
    }
}
export const get_empdata=async (req,res)=>{
    try{
        const page=parseInt(req.query.page)||1
        const limit=parseInt(req.query.limit) || 5
        console.log(page)
        const skip=(page-1) * limit
        const data=await Employee.find()
        .skip(skip)
        .limit(limit)
        const totalrecords=await Employee.countDocuments()
        console.log(totalrecords)
        res.json(
            {
            success:true,
            limit,
            page,
            totalpages:Math.ceil(totalrecords / limit),
            data
        }
        )
    }
    catch{
        res.status(500).json({success:false,message:"internal server error"})
    }
}
export const Delete_emp=async (req,res)=>{
    try{
        const {id}=req.params
        await Employee.findByIdAndDelete(id)
        res.json({success:true})
    }
    catch(err){
        console.log(err)
    }
}
export const edit_emp=async(req,res)=>{
    try{
        const {id}=req.params
        console.log(id)
       let data= await Employee.findByIdAndUpdate(id,req.body,{new:true})
       console.log(data)
        res.json({success:true})
    }
    catch(err){
        console.log(err)
    }
}