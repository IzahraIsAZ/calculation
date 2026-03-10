import connectDB from "@/lib/mongodb"
import Order from "@/models/Order"
import { NextResponse } from "next/server"

export async function PATCH(request, { params }) {
  try {
    await connectDB()
    const { status } = await request.json()
    const resolvedParams = await params
    const order = await Order.findByIdAndUpdate(resolvedParams.id, { status }, { new: true })
    return NextResponse.json({ success: true, order })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB()
    const resolvedParams = await params
    await Order.findByIdAndDelete(resolvedParams.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
