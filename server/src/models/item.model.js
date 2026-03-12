import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ['wallet', 'phone', 'documents', 'keys', 'pet', 'bag', 'other'],
    },

    status: {
      type: String,
      enum: ['lost', 'found'],
      required: true,
    },

    images: [
      {
        type: String,
        required: true,
      },
    ],

    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    lostDate: {
      type: Date,
    },

    foundDate: {
      type: Date,
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    isRecovered: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

itemSchema.index({ location: '2dsphere' });

const Item = mongoose.model('Item', itemSchema);
export default Item;
