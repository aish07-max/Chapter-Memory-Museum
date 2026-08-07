import mongoose from "mongoose";

const memorySchema = new mongoose.Schema(
  {
    // Owner of this memory
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Which semester this memory belongs to
    semester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Semester",
      required: true,
      index: true,
    },

    // Memory title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Story behind the memory
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Multiple photos
    photos: [
      {
        type: String,
      },
    ],

    // Search keywords
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],

    // Date of the event
    eventDate: {
      type: Date,
      required: true,
    },

    // Optional location
    location: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for fast semester search
memorySchema.index({
  user: 1,
  semester: 1,
});

// Fast tag searching
memorySchema.index({
  tags: 1,
});

// Timeline sorting
memorySchema.index({
  eventDate: -1,
});


const Memory = mongoose.model("Memory", memorySchema);

export default Memory;