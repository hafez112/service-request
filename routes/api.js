const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// الحصول على جميع الخدمات
router.get('/services', async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// تقديم طلب خدمة جديد
router.post('/services', async (req, res) => {
  try {
    const { serviceType, customerName, phone, address, details } = req.body;
    
    // التحقق من الحقول المطلوبة
    if (!serviceType || !customerName || !phone || !address) {
      return res.status(400).json({ 
        success: false, 
        error: 'جميع الحقول مطلوبة ما عدا التفاصيل' 
      });
    }
    
    const newService = new Service({
      serviceType,
      customerName,
      phone,
      address,
      details
    });
    
    await newService.save();
    res.status(201).json({ success: true, data: newService });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// الحصول على خدمة محددة
router.get('/services/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, error: 'الخدمة غير موجودة' });
    }
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// تحديث حالة الخدمة
router.patch('/services/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'in-progress', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ success: false, error: 'حالة غير صالحة' });
    }
    
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!service) {
      return res.status(404).json({ success: false, error: 'الخدمة غير موجودة' });
    }
    
    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;