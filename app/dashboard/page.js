'use client'
import { useState, useEffect } from 'react'

const statusColors = {
  'جديد': 'bg-blue-100 text-blue-700',
  'قيد الطباعة': 'bg-yellow-100 text-yellow-700',
  'جاهز': 'bg-purple-100 text-purple-700',
  'بالتوصيل': 'bg-orange-100 text-orange-700',
  'تم التوصيل': 'bg-green-100 text-green-700',
}

export default function Dashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('الكل')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetchOrders()
  }, [])

  async function fetchOrders() {
    setLoading(true)
    const res = await fetch('/api/orders')
    const data = await res.json()
    if (data.success) setOrders(data.orders)
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await fetch(`/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
    fetchOrders()
    setSelected(null)
  }

  const filtered = filter === 'الكل' ? orders : orders.filter(o => o.status === filter)

  const stats = {
    total: orders.length,
    new: orders.filter(o => o.status === 'جديد').length,
    printing: orders.filter(o => o.status === 'قيد الطباعة').length,
    delivered: orders.filter(o => o.status === 'تم التوصيل').length,
    revenue: orders.reduce((sum, o) => sum + o.totalPrice, 0)
  }

  return (
    <main className="min-h-screen bg-[#f5f0e8]" dir="rtl">

      {/* NAV */}
      <nav className="bg-black text-white px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
          <span className="font-black text-xl">كالكوليشن</span>
          <span className="text-gray-500 text-sm">— لوحة الإدارة</span>
        </div>
        <button onClick={fetchOrders}
          className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-bold transition">
          🔄 تحديث
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-8 py-8">

        {/* STATS */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          {[
            { label: 'كل الطلبات', value: stats.total, icon: '📦', color: 'bg-white' },
            { label: 'طلبات جديدة', value: stats.new, icon: '🔔', color: 'bg-blue-50' },
            { label: 'قيد الطباعة', value: stats.printing, icon: '🖨️', color: 'bg-yellow-50' },
            { label: 'تم التوصيل', value: stats.delivered, icon: '✅', color: 'bg-green-50' },
            { label: 'إجمالي الدخل', value: stats.revenue.toLocaleString() + ' د.ع', icon: '💰', color: 'bg-orange-50' },
          ].map(s => (
            <div key={s.label} className={`${s.color} rounded-2xl p-5 border border-[#e0d8cc]`}>
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-2xl font-black">{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {['الكل', 'جديد', 'قيد الطباعة', 'جاهز', 'بالتوصيل', 'تم التوصيل'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-xl font-bold text-sm border-2 transition
                ${filter === f ? 'bg-black text-white border-black' : 'bg-white border-[#e0d8cc] hover:border-black'}`}>
              {f}
              {f !== 'الكل' && (
                <span className="mr-2 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs">
                  {orders.filter(o => o.status === f).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ORDERS TABLE */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">⏳ جاري التحميل...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400 bg-white rounded-2xl border border-[#e0d8cc]">
            <div className="text-5xl mb-4">📭</div>
            <div className="font-bold">ما في طلبات</div>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(order => (
              <div key={order._id}
                className="bg-white rounded-2xl border border-[#e0d8cc] p-6 hover:border-red-300 transition cursor-pointer"
                onClick={() => setSelected(selected?._id === order._id ? null : order)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#f5f0e8] rounded-xl flex items-center justify-center text-xl font-black text-red-600">
                      {order.customerName?.charAt(0)}
                    </div>
                    <div>
                      <div className="font-black text-lg">{order.customerName}</div>
                      <div className="text-sm text-gray-400">{order.customerPhone}</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">{order.service}</div>
                    <div className="text-sm text-gray-400">الكمية: {order.options?.quantity}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-black text-red-600">{order.totalPrice?.toLocaleString()} د.ع</div>
                  </div>
                  <div className={`px-4 py-2 rounded-xl font-bold text-sm ${statusColors[order.status]}`}>
                    {order.status}
                  </div>
                  <div className="text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString('ar-IQ')}
                  </div>
                </div>

                {/* تفاصيل الطلب */}
                {selected?._id === order._id && (
                  <div className="mt-6 pt-6 border-t border-[#e0d8cc]">
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-[#f5f0e8] rounded-xl p-4">
                        <div className="text-xs text-gray-400 mb-1">عنوان التوصيل</div>
                        <div className="font-bold">{order.address}</div>
                      </div>
                      <div className="bg-[#f5f0e8] rounded-xl p-4">
                        <div className="text-xs text-gray-400 mb-1">خيارات الطباعة</div>
                        <div className="font-bold">{order.options?.color} — {order.options?.size}</div>
                      </div>
                    </div>
                    <div>
                      <div className="font-black mb-3">تحديث الحالة:</div>
                      <div className="flex gap-3 flex-wrap">
                        {['جديد', 'قيد الطباعة', 'جاهز', 'بالتوصيل', 'تم التوصيل'].map(s => (
                          <button key={s}
                            onClick={(e) => { e.stopPropagation(); updateStatus(order._id, s) }}
                            className={`px-5 py-2 rounded-xl font-bold text-sm border-2 transition
                              ${order.status === s
                                ? 'bg-black text-white border-black'
                                : 'border-[#e0d8cc] hover:border-black'}`}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}