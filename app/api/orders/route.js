import connectDB from '@/lib/mongodb'
import Order from '@/models/Order'
import { NextResponse } from 'next/server'

// جلب كل الطلبات
export async function GET() {
  try {
    await connectDB()
    const orders = await Order.find().sort({ createdAt: -1 })
    return NextResponse.json({ success: true, orders })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// إضافة طلب جديد
export async function POST(request) {
  try {
    await connectDB()
    const body = await request.json()
    const order = await Order.create(body)
    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}