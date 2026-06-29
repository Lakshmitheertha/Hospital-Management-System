const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({
    registrationId: { type: String, unique: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    phone: { type: String, required: true },
    email: { type: String },
    bloodGroup: { type: String, enum: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
    address: { type: String },
    medicalHistory: { type: String },
    registeredAt: { type: Date, default: Date.now }
})

// Auto-generate Registration ID before saving
patientSchema.pre('save', async function () {
    if (this.registrationId) return;

    const count = await mongoose.model('Patient').countDocuments();

    this.registrationId = `HMS-${String(count + 1).padStart(4, '0')}`;
});

module.exports = mongoose.model('Patient', patientSchema)