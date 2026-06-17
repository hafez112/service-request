const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const bodyParser = require('body-parser');
const apiRoutes = require('./routes/api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// إعدادات المحرك
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// الاتصال بقاعدة البيانات MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/service_requests')
  .then(() => console.log('✅ متصل بقاعدة البيانات MongoDB'))
  .catch(err => console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err));

// الصفحات الرئيسية
app.get('/', (req, res) => {
  res.render('index', { title: 'الصفحة الرئيسية' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'الخدمات المتاحة' });
});

app.get('/submit', (req, res) => {
  res.render('submit', { title: 'تقديم طلب خدمة' });
});

// مسارات API
app.use('/api', apiRoutes);

// صفحة النجاح
app.get('/success', (req, res) => {
  res.render('success', { title: 'تم تقديم الطلب' });
});

// معالجة الأخطاء 404
app.use((req, res) => {
  res.status(404).render('404', { title: 'الصفحة غير موجودة' });
});

// تشغيل الخادم
app.listen(PORT, () => {
  console.log(`🚀 الخادم يعمل على http://localhost:${PORT}`);
});