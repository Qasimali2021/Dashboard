import mongoose from 'mongoose'
const imageSchema=new mongoose.Schema({  
    name: { type: String, required: true },
    url: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now },
});


const imageModel = mongoose.models.img || mongoose.model('img', imageSchema);
export default imageModel;