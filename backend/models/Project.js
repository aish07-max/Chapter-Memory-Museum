import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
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

    techStack: [
      {
        type: String,
        trim: true,
      },
    ],

    skillsLearned: [
      {
        type: String,
        trim: true,
      },
    ],

    githubLink: {
      type: String,
      default: "",
    },

    screenshots: [
      {
        type: String,
      },
    ],

    teammates: [
      {
        type: String,
        trim: true,
      },
    ],

    reflection: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
    },

    endDate: {
      type: Date,
    },

    projectType: {
      type: String,
      enum: [
        "Academic",
        "Personal",
        "Hackathon",
        "Research",
        "Internship",
      ],
      default: "Academic",
    },

    status: {
      type: String,
      enum: [
        "Completed",
        "In Progress",
        "On Hold",
      ],
      default: "Completed",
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

projectSchema.index({ user: 1, semester: 1 });
projectSchema.index({ tags: 1 });
projectSchema.index({ techStack: 1 });

const Project = mongoose.model("Project", projectSchema);

export default Project;