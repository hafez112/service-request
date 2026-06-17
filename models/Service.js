const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  serviceType: {
    type: String,
    required: [true, 'يرجى اختيار نوع الخدمة']
  },
  customerName: {
    type: String,
    required: [true, 'يرجى إدخال اسم العميل']
  },
  phone: {
    type: String,
    required: [true, 'يرجى إدخال رقم الهاتف']
  },
  address: {
    type: String,
    required: [true, 'يرجى إدخال العنوان']
  },
  details: {
    type: String,
    required: false
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', serviceSchema);