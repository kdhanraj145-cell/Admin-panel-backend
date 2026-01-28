import mongoose from 'mongoose'

const adminschema=mongoose.Schema({
    name:{
        type:String,
        require:[true,"Name is required"],
        trim:true,
        minlength:[4,"Name must be at least 3 characters"],
        maxlength:[50,"Name cannot exceed 50 characters"]
    },
    password: {
        type:String,
        required:[true,"password is required"],
        validate:{
            validator:function (value){
                 return /^(?=.*[A-Za-z])(?=.*\d).+$/.test(value);
            },
            message:"Password must contain letters and numbers"
        }
    },
    email:{
        type:String,
        require:[true,"Email is required"],
        unique:true,
        lowercase:true,
        match:[
             /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
             "please enter valid email"
        ]
    },
    role:{type:String,require:true},
})

export default mongoose.model("Admin",adminschema)