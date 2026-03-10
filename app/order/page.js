'use client'
import { useState } from 'react'

const services = [
  { id: 'documents', icon: '📄', name: 'وثائق', pricePerUnit: 250, unit: 'صفحة' },
  { id: 'cards', icon: '🪪', name: 'بزنس كاردات', pricePerUnit: 150, unit: 'كارت' },
  { id: 'photos', icon: '🖼️', name: 'صور', pricePerUnit: 500, unit: 'صورة' },
  { id: 'brochure', icon: '📋', name: 'بروشور', pricePerUnit: 500, unit: 'قطعة' },
  { id: 'banner', icon: '🚩', name: 'بانر', pricePerUnit: 25000, unit: 'م²' },
  { id: 'clothes', icon: '👕', name: 'ملابس', pricePerUnit: 15000, unit: 'قطعة' },
]

export default function OrderPage() {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [color, setColor] = useState('أبيض وأسود')
  const [size, setSize] = useState('A4')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const service = services.find(s => s.id === selected)
  const total = service ? service.pricePerUnit * quantity : 0

  async function submitOrder() {
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          service: service.name,
          options: { color, size, quantity },
          totalPrice: total,
          address,
        })
      })
      const data = await res.json()
      if (data.success) setDone(true)
    } catch (e) {
      alert('صار خطأ، حاول مرة ثانية')
    }
    setLoading(false)
  }

  if (done) return (
    <main className="min-h-screen bg-[#f5f0e8] flex items-center justify-center" dir="rtl">
      <div className="bg-white rounded-3xl p-16 text-center shadow-xl max-w-md">
        <div className="text-7xl mb-6">🎉</div>
        <h2 className="text-3xl font-black mb-4">طلبك وصلنا!</h2>
        <p className="text-gray-400 mb-8">راح نتواصل معك على رقم الهاتف قريباً</p>
        <a href="/" className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold inline-block hover:bg-red-700 transition">
          رجوع للرئيسية
        </a>
      </div>
    </main>
  )

  return (
    <main className="min-h-screen bg-[#f5f0e8]" dir="rtl">

      {/* NAV */}
      <nav className="bg-[#f5f0e8]/90 backdrop-blur border-b border-[#e0d8cc] px-8 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
          <span className="font-black text-xl">كالكوليشن</span>
        </a>
        <div className="text-sm text-gray-400">سوي طلب جديد</div>
      </nav>

      <div className="max-w-2xl mx-auto px-8 py-12">

        {/* STEPS INDICATOR */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm transition
                ${step >= s ? 'bg-red-600 text-white' : 'bg-white border-2 border-[#e0d8cc] text-gray-400'}`}>
                {s}
              </div>
              {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-red-600' : 'bg-[#e0d8cc]'}`}></div>}
            </div>
          ))}
        </div>

        {/* STEP 1 — اختار الخدمة */}
        {step === 1 && (
          <div>
            <h2 className="text-3xl font-black mb-2 text-center">شنو تريد تطبع؟</h2>
            <p className="text-gray-400 text-center mb-8">اختار نوع الخدمة</p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {services.map(s => (
                <div key={s.id}
                  onClick={() => setSelected(s.id)}
                  className={`bg-white rounded-2xl p-6 text-center cursor-pointer border-2 transition hover:-translate-y-1
                    ${selected === s.id ? 'border-red-500 shadow-lg shadow-red-100' : 'border-[#e0d8cc] hover:border-red-300'}`}>
                  <div className="text-4xl mb-3">{s.icon}</div>
                  <div className="font-black text-sm">{s.name}</div>
                  <div className="text-xs text-gray-400 mt-1">{s.pricePerUnit.toLocaleString()} د.ع / {s.unit}</div>
                </div>
              ))}
            </div>
            <button
              onClick={() => selected && setStep(2)}
              className={`w-full py-4 rounded-xl font-black text-lg transition
                ${selected ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
              التالي ←
            </button>
          </div>
        )}

        {/* STEP 2 — خيارات الطباعة */}
        {step === 2 && service && (
          <div>
            <h2 className="text-3xl font-black mb-2 text-center">خيارات الطباعة</h2>
            <p className="text-gray-400 text-center mb-8">حدد التفاصيل</p>

            <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc] mb-4">
              <label className="font-bold mb-3 block">الكمية ({service.unit})</label>
              <div className="flex items-center gap-4">
                <button onClick={() => quantity > 1 && setQuantity(q => q - 1)}
                  className="w-10 h-10 rounded-full bg-[#f5f0e8] font-black text-xl hover:bg-red-100 transition">−</button>
                <span className="text-2xl font-black w-16 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 rounded-full bg-[#f5f0e8] font-black text-xl hover:bg-red-100 transition">+</button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc] mb-4">
              <label className="font-bold mb-3 block">اللون</label>
              <div className="flex gap-3">
                {['أبيض وأسود', 'ملون'].map(c => (
                  <button key={c} onClick={() => setColor(c)}
                    className={`px-6 py-2 rounded-xl font-bold border-2 transition
                      ${color === c ? 'border-red-500 bg-red-50 text-red-600' : 'border-[#e0d8cc] hover:border-red-300'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc] mb-6">
              <label className="font-bold mb-3 block">المقاس</label>
              <div className="flex gap-3 flex-wrap">
                {['A4', 'A3', 'A5', 'Letter'].map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className={`px-6 py-2 rounded-xl font-bold border-2 transition
                      ${size === s ? 'border-red-500 bg-red-50 text-red-600' : 'border-[#e0d8cc] hover:border-red-300'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* السعر */}
            <div className="bg-black rounded-2xl p-6 mb-6 flex items-center justify-between">
              <div>
                <div className="text-gray-400 text-sm">المجموع</div>
                <div className="text-3xl font-black text-orange-400">{total.toLocaleString()} د.ع</div>
              </div>
              <div className="text-gray-400 text-sm text-left">
                {quantity} {service.unit} × {service.pricePerUnit.toLocaleString()} د.ع
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-xl font-black border-2 border-[#e0d8cc] hover:border-black transition">
                ← رجوع
              </button>
              <button onClick={() => setStep(3)}
                className="flex-2 flex-grow py-4 rounded-xl font-black bg-red-600 text-white hover:bg-red-700 transition">
                التالي ←
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — بيانات الزبون */}
        {step === 3 && (
          <div>
            <h2 className="text-3xl font-black mb-2 text-center">بيانات التوصيل</h2>
            <p className="text-gray-400 text-center mb-8">نحتاج بياناتك عشان نوصلك الطلب</p>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc]">
                <label className="font-bold mb-2 block">الاسم الكامل</label>
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder="اسمك هنا..."
                  className="w-full bg-[#f5f0e8] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400 text-right" />
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc]">
                <label className="font-bold mb-2 block">رقم الهاتف</label>
                <input value={phone} onChange={e => setPhone(e.target.value)}
                  placeholder="07xx xxx xxxx"
                  className="w-full bg-[#f5f0e8] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400 text-right" />
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#e0d8cc]">
                <label className="font-bold mb-2 block">عنوان التوصيل</label>
                <textarea value={address} onChange={e => setAddress(e.target.value)}
                  placeholder="المحافظة، الحي، الشارع..."
                  rows={3}
                  className="w-full bg-[#f5f0e8] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400 text-right resize-none" />
              </div>
            </div>

            {/* ملخص الطلب */}
            <div className="bg-black rounded-2xl p-6 my-6">
              <div className="text-gray-400 text-sm mb-3">ملخص الطلب</div>
              <div className="flex justify-between text-white mb-2">
                <span>{service?.name} × {quantity}</span>
                <span>{total.toLocaleString()} د.ع</span>
              </div>
              <div className="flex justify-between text-gray-400 text-sm mb-2">
                <span>اللون</span><span>{color}</span>
              </div>
              <div className="flex justify-between text-gray-400 text-sm">
                <span>المقاس</span><span>{size}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(2)}
                className="flex-1 py-4 rounded-xl font-black border-2 border-[#e0d8cc] hover:border-black transition">
                ← رجوع
              </button>
              <button
                onClick={submitOrder}
                disabled={!name || !phone || !address || loading}
                className={`flex-grow py-4 rounded-xl font-black text-lg transition
                  ${name && phone && address && !loading
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                {loading ? '⏳ جاري الإرسال...' : '✅ أرسل الطلب'}
              </button>
            </div>
          </div>
        )}

      </div>
    </main>
  )
}

