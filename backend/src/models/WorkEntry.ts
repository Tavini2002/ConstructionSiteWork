import mongoose from "mongoose";

const workEntrySchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },

    workType: {
      type: String,
      required: true,
    },

    volume: {
      type: Number,
      required: true,
    },

    unit: {
      type: String,
      required: true,
    },

    performer: {
      type: String,
      required: true,
    },
  },

  {
    timestamps: true,
  }
);

export default mongoose.model("WorkEntry", workEntrySchema);