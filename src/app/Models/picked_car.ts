import mongoose from 'mongoose'
const PickedCarSchema=new mongoose.Schema({  
    logo:{type:String},
    carBrand:{type:String},
    LicencPlate:{type:String},
    serialNumber:{type:String},
customerPhone:{type:String},
branch:{type:String},

PickedTime: {
    type: Date,
    default: Date.now, 
  },
});
const PickedCarModel = mongoose.models.pick_Car || mongoose.model('pick_Car', PickedCarSchema);
export default PickedCarModel;