import mongoose from 'mongoose';
const driverSchema = new mongoose.Schema({
    image: { type: String },
    fullName: { type: String},
    branch: { type: String },
    active: { type: Boolean, default: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ['admin', 'driver'], default: 'driver' },
}, { timestamps: true });

const driverModel = mongoose.models.user || mongoose.model('user', driverSchema);
export default driverModel;
