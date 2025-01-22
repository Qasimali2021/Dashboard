import mongoose from 'mongoose'
const BranchesSchema=new mongoose.Schema({  
    logo:{type:String},
name:{type:String},
active:{type:Boolean},
address:{type:String}

});


const BranchesModel = mongoose.models.branch || mongoose.model('branch', BranchesSchema);
export default BranchesModel;