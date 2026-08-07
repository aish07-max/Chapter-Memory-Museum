import mongoose from "mongoose";

const achievementSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    semester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Semester",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    issuer: {
      type: String,
      default: "",
      trim: true,
    },

    certificateUrl: {
      type: String,
      default: "",
    },

    achievementDate: {
      type: Date,
      required: true,
    },

    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Fast search
achievementSchema.index({
  user: 1,
  semester: 1,
});

achievementSchema.index({
  tags: 1,
});

achievementSchema.index({
  achievementDate: -1,
});

const Achievement = mongoose.model("Achievement", achievementSchema);

export default Achievement;