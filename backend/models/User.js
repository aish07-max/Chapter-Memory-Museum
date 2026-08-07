// models/User.js

import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// 1. Define the schema — the shape/rules for each User document
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // excludes password from query results by default
    },
    profilePhoto: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// 2. Pre-save middleware — runs automatically before a document is saved
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// 3. Instance method — available on every document fetched from this model
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// 4. Create the model from the schema
const User = mongoose.model('User', userSchema);

// 5. Export as default
export default User;