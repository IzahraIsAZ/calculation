import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  service: { type: String, required: true },
  fileUrl: { type: String },
  options: { type: Object },
  totalPrice: { type: Number, required: true },
  address: { type: String, required: true },
  status: {
    type: String,
    enum: ['جديد', 'قيد الطباعة', 'جاهز', 'بالتوصيل', 'تم التوصيل'],
    default: 'جديد'
  },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)