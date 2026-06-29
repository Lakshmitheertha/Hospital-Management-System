const mongoose = require('mongoose')

const medicalRecordSchema = new mongoose.Schema({
  patientId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  diagnosis:    { type: String, required: true },
  prescription: { type: String },
  notes:        { type: String },
  date:         { type: Date, default: Date.now },
  createdAt:    { type: Date, default: Date.now }
})

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema)