import mongoose, { Schema, Document } from 'mongoose';

interface OperatingHours {
  day: string;
  open: string;
  close: string;
}

export interface IStore extends Document {
  storeName: string;
  storeManager?: string;
  address: string;
  phone: string;
  email?: string;
  operatingHours: OperatingHours[];
}

const OperatingHoursSchema = new Schema<OperatingHours>({
  day: { type: String, required: true },
  open: { type: String, required: true },  // e.g., "09:00 AM"
  close: { type: String, required: true }, // e.g., "10:00 PM"
});

const StoreSchema = new Schema<IStore>(
  {
    storeName: { type: String, required: true },
    storeManager: { type: String },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    operatingHours: {
      type: [OperatingHoursSchema],
      default: [
        { day: 'Monday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Tuesday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Wednesday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Thursday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Friday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Saturday', open: '09:00 AM', close: '10:00 PM' },
        { day: 'Sunday', open: '09:00 AM', close: '10:00 PM' },
      ],
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStore>('Store', StoreSchema);
