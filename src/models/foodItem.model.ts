import mongoose, { Schema, Document } from 'mongoose';

export interface IFoodItem extends Document {
  name: string;
  category: 'Salads' | 'Bowls' | 'Wraps' | 'Beverages' | 'Desserts';
  price: number;
  stockQuantity: number;
  description?: string;
  tags?: string[];
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
}

const FoodItemSchema = new Schema<IFoodItem>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Salads', 'Bowls', 'Wraps', 'Beverages', 'Desserts'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  stockQuantity: {
    type: Number,
    default: 0,
    min: 0,
  },
  description: {
    type: String,
  },
  tags: {
    type: [String],
    default: [],
  },
  nutritionalInfo: {
    calories: {
      type: Number,
      min: 0,
    },
    protein: {
      type: Number,
      min: 0,
    },
    carbs: {
      type: Number,
      min: 0,
    },
    fat: {
      type: Number,
      min: 0,
    },
  },
}, {
  timestamps: true,
});

export default mongoose.model<IFoodItem>('FoodItem', FoodItemSchema);
