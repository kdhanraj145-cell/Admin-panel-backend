
import mongoose from "mongoose"
const studentschema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true,
        minlength:[3,"Name must be at least 3 characters"],
        maxlength:[50,"Name cannot exceed 50 characters"]
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        match:[
             /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please enter a valid email",
        ]
    },
    course:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:"",
    },
},
    {
        timestamps:true
    }
)

 export default mongoose.model("Student",studentschema)