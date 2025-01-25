import mongoose from 'mongoose'
const AdminSchema=new mongoose.Schema({  
email:{type:String , unique:true},
name:{type:String},
password:{type:String},
otp:{type:String}
});
const adminModel = mongoose.models.admin || mongoose.model('admin', AdminSchema);
export default adminModel;  