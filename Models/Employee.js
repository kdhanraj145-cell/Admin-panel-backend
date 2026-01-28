import mongoose from "mongoose";

const employeeschema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true,
        length:[3,"Name must be at least 3 characters"],
        maxlength:[50,"Name cannot exceed 50 characters"]
    },
    email:
    {
        type:String,
        required:[true,"email is required"],
        unique:true,
        lowercase:true,
        match:[
             /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please enter a valid email",
        ]

    },
    role:
    {
        type:String,
        required:[true,"Role is required"],
    },
    Specilization:{
        type:String,
        required:true
    },
    image:{type:String}
})

export default mongoose.model("Employee",employeeschema)