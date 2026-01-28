import Student from '../Models/Studentsdata.js'

export const studentdata=async(req,res)=>{
    try {
       const role = req.user.role.trim().toLowerCase();
        console.log(role)
        if (role !== "super admin" && role !== "manager") {
        return res.status(403).json({ message: "only admin can add details" });
        }

        const imageUrl = req.file
        ? `http://localhost:4000/uploads/${req.file.filename}`
        : "";

      const student = new Student({
        name: req.body.name,
        email: req.body.email,
        course: req.body.course,
        image: imageUrl,
      });
      await student.save();
      res.status(201).json({success:true,message:"Student added successfully",data:student})
    }
    catch(err){
        if(err.code===11000){
            return res.status(400).json({
                success:false,
                message:"Email already exists"
            })
        }
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}
export const get_studentdata=async(req,res)=>{
    console.log("route working")
    try{
        const page=parseInt(req.query.page) || 1
        const limit=parseInt(req.query.limit) || 5
        const skip = (page - 1) * limit;
        console.log(page)
        console.log(limit)
        const data=await Student.find()
        .skip(skip)
        .limit(limit)
        const totalrecords= await Student.countDocuments()
        if(data.length===0){
            return res.json({success:false})
        }
        console.log("data received")
        res.json({
        success:true,
        page,
        limit,
        totalrecords,
        totalpages:Math.ceil(totalrecords / limit),
        data,
    })
    }
    catch(err){
        res.status(500).json({message:false})
    }
}
export const Delete_stu=async (req,res)=>{
        const role=req.user.role.trim().toLowerCase()
      if (role !== "super Admin" && role !== "manager") {
            return res.status(403).json({ message: "you are not allowed" });
        }  
    try{
        const {id}=req.params
        await Student.findByIdAndDelete(id)
        res.json({success:true})
    }
    catch(err){
        console.log(err)
    }
}
export const edit_stu=async(req,res)=>{
        const role=req.user.role.trim().toLowerCase()
      if (role !== "super Admin" && role !== "manager") {
            return res.status(403).json({ message: "you are not allowed" });
        } 
    try{
        const {id}=req.params
        console.log(id)
       let data= await Student.findByIdAndUpdate(id,req.body,{new:true})
       console.log(data)
        res.json({success:true})
    }
    catch(err){
        console.log(err)
    }
}