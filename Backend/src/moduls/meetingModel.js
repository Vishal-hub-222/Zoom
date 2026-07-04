import mongoose from "mongoose"

const meetingSchema = new mongoose.Schema(
    {
        user_id:{type:String},
        meetingCode:{type:String, required:ture},
        data:{type:Date,default:Date.now,required:true}
    }
)

const Meeting=mongoose.model("Meeting",meetingSchema);
export {meeting};