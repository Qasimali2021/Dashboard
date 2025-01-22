import mongoose from 'mongoose';

const DroppedCarSchema = new mongoose.Schema({
  logo: { type: String },
  carBrand: { type: String },
  LicencPlate: { type: String },
  serialNumber: { type: String },
  customerPhone: { type: String },
  branch: { type: String },
  PickedTime: { type: Date },
  DropTime: { type: Date, default: Date.now() },
});

const DroppedCarModel =
  mongoose.models.dropCar || mongoose.model('dropCar', DroppedCarSchema);

export default DroppedCarModel;
