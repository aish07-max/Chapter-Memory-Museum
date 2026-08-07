import mongoose from "mongoose";

const semesterSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    semesterNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },

    title: {
      type: String,
      default: function () {
        return `Semester ${this.semesterNumber}`;
      },
      trim: true,
    },

    academicYear: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// One user cannot have duplicate semester numbers
semesterSchema.index(
  { user: 1, semesterNumber: 1 },
  { unique: true }
);

const Semester = mongoose.model("Semester", semesterSchema);

export default Semester;