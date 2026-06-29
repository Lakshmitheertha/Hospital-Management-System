const mongoose = require('mongoose')

const billSchema = new mongoose.Schema({
  patientId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  description: { type: String, required: true },
  amount:      { type: Number, required: true },
  status:      { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
  createdAt:   { type: Date, default: Date.now }
})

module.exports = mongoose.model('Bill', billSchema)