import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      match: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      match: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/,
    },

    birthDate: {
      type: Date,
      validate: {
        validator: function (fecha) {
          return !fecha || fecha <= new Date();
        },
        message: "La fecha de nacimiento no puede ser futura",
      },
    },

    phone: {
      type: String,
      trim: true,
      match: [/^\d{8,15}$/, "El teléfono debe tener entre 8 y 15 dígitos"],
    },
  },
  {
    _id: false,
  }
);

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
      match: /^[a-zA-Z0-9]+$/,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    profile: {
      type: profileSchema,
      required: true,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.virtual("events", {
  ref: "Event",
  localField: "_id",
  foreignField: "organizer",
});

userSchema.pre(/^find/, function () {
  this.where({ deletedAt: null });
});

export const UserModel = mongoose.model("User", userSchema);
