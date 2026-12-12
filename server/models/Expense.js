const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true, min: 0.01 },
    label: { type: String, default: 'Other', trim: true, maxlength: 30 },
    note: { type: String, default: '', trim: true, maxlength: 100 },
    // Stored as text "YYYY-MM-DD" (the user's own local date), so there are no timezone problems
    date: { type: String, required: true },
  },
  { timestamps: true }
);

expenseSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('Expense', expenseSchema);
