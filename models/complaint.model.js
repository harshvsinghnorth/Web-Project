import mongoose from "mongoose";
const {Schema} = mongoose;

const complaintSchema = new Schema({
    category :{
        type:Schema.Types.ObjectId,
        ref:'Category',
        required:true,
    },
    address:{
        type: String,
        required: true,
    },
    description:{
        type: String,
        required: false,
    },
    status:{
        type: String,
        enum:['Pending','Resolved','In-Progress'],
    },
    user:{
        type:Schema.Types.ObjectId,
        ref:'User',
        required:true,
    }

},{
    timestamps: true
});
const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;