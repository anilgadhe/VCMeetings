
import { Schema ,model } from "mongoose";

const meetingSchema = new Schema({

    user_id:{type:String},
    meetingCode:{type:String,requied:true},
    date:{type:date,default:Date.now , required:true}
});


const Meeting = model("Meeting",meetingSchema);

export {Meeting}