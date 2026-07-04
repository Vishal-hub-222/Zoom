import mongoose from "mongoose";

const userSchema=new mongoose.Schema(
    {
        name : {
            type:String,
            required:true
        },
        username:{
            type : String,
            require:true,
            unique:true
        },
        password:{
            type:String,
            require:true,
            unique:true
        },
        token:{type:String}
    }
)

const User= mongoose.model("User",userSchema);


export {User};