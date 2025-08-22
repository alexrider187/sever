import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },

    role: {
      type: String,
      enum: ['student', 'organizer', 'admin'],
      default: 'student'
    }
  },

  { timestamps: true}

);

// Hash password before saving
userSchema.pre('save', async function (next)  {
  try {
    if(!this.isModified('password')) return next();

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch(err) {
    next(err);
  }

});

// compare password
userSchema.methods.comparePassword = async function ( enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User =  mongoose.model('User', userSchema);

export default User;

