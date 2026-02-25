const { Schema, model } = require("mongoose");

const ApplicationSchema = new Schema(
  {
    userId: { 
        type: Schema.Types.ObjectId, 
        ref: "User", 
        default: null 
    },
    fio: { 
        type: String, 
        required: true, 
        trim: true 
    },
    datetime: { 
        type: Date, 
        required: true 
    },
    room: { 
        type: String, 
        required: true, 
        trim: true 
    },
    paymentType: { 
        type: String, 
        enum: ["cash", "card"], 
        required: true 
    },
    status: {
      type: String,
      enum: ["new", "in-work", "complete", "canceled"],
      default: "Новая",
    },
    cancelReason: { 
        type: String, 
        default: "" 
    },
  },
  { timestamps: true }
);

module.exports = model("Application", ApplicationSchema);