export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f0e8]" dir="rtl">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f0e8]/90 backdrop-blur border-b border-[#e0d8cc] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
          <span className="font-black text-2xl">كالكوليشن</span>
          <span className="text-sm text-gray-400 font-light">Calculation</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-gray-500 hover:text-black transition">الخدمات</a>
          <a href="#" className="text-gray-500 hover:text-black transition">كيف يشتغل</a>
          <a href="#" className="text-gray-500 hover:text-black transition">الأسعار</a>
          <button className="bg-black text-white px-6 py-2 rounded-lg font-bold hover:bg-red-600 transition">
            ابدأ الحين
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-8 max-w-6xl mx-auto grid grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white border border-[#e0d8cc] px-4 py-2 rounded-full text-sm text-gray-500 mb-6">
            🎉 <span className="text-red-600 font-bold">جديد</span> منصة الطباعة الذكية
          </div>
          <h1 className="text-6xl font-black leading-tight mb-6">
            اطبع أي شي<br />
            من <span className="text-red-600 underline decoration-red-600">بيتك</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-8">
            ارفع ملفك، اختار خدمة الطباعة، وادفع إلكترونياً. نطبع ونوصلك الطلب على بابك.
          </p>
          <div className="flex gap-4">
            <button className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition hover:-translate-y-1 shadow-lg shadow-red-200">
              📤 ارفع ملفك الحين
            </button>
            <button className="border-2 border-[#e0d8cc] px-6 py-4 rounded-xl font-bold text-lg hover:border-black transition">
              شوف كيف يشتغل
            </button>
          </div>
          <div className="flex gap-12 mt-12 pt-8 border-t border-[#e0d8cc]">
            <div className="text-center">
              <div className="text-4xl font-black">+500</div>
              <div className="text-sm text-gray-400 mt-1">زبون راضي</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black">24h</div>
              <div className="text-sm text-gray-400 mt-1">توصيل سريع</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black">8+</div>
              <div className="text-sm text-gray-400 mt-1">خدمة طباعة</div>
            </div>
          </div>
        </div>

        {/* SERVICES PREVIEW */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-[#e0d8cc]">
          <div className="text-lg font-black mb-6">🖨️ شنو تريد تطبع؟</div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: "📄", name: "وثائق" },
              { icon: "🪪", name: "كاردات" },
              { icon: "🖼️", name: "صور" },
              { icon: "📋", name: "بروشور" },
              { icon: "🚩", name: "بانر" },
              { icon: "👕", name: "ملابس" },
            ].map((s) => (
              <div key={s.name} className="bg-[#f5f0e8] rounded-xl p-3 text-center cursor-pointer hover:border hover:border-red-500 hover:bg-white transition">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-xs font-bold">{s.name}</div>
              </div>
            ))}
          </div>
          <div className="border-2 border-dashed border-[#e0d8cc] rounded-xl p-6 text-center hover:border-red-400 transition cursor-pointer">
            <div className="text-3xl mb-2">📤</div>
            <div className="font-bold mb-1">ارفع ملفك هنا</div>
            <div className="text-sm text-gray-400">PDF, Word, JPG, PNG</div>
          </div>
          <div className="bg-black rounded-xl p-4 mt-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">المجموع المتوقع</div>
              <div className="text-2xl font-black text-orange-400">٢٥,٠٠٠ د.ع</div>
            </div>
            <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-bold">
              اطلب الحين ←
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <div className="text-red-600 font-bold text-sm uppercase tracking-widest mb-4">خدماتنا</div>
        <h2 className="text-5xl font-black mb-16">كل خدمات الطباعة<br />بمكان واحد</h2>
        <div className="grid grid-cols-3 gap-6">
          {[
            { icon: "📄", name: "طباعة وثائق", desc: "PDF, Word, Excel بكل المقاسات والألوان", price: "٢٥٠ د.ع / صفحة" },
            { icon: "🪪", name: "بزنس كاردات", desc: "كاردات احترافية بأوراق فاخرة وتشطيبات متعددة", price: "١٥,٠٠٠ د.ع / ١٠٠" },
            { icon: "🖼️", name: "طباعة صور", desc: "صور عالية الجودة بمقاسات مختلفة", price: "٥٠٠ د.ع / صورة" },
            { icon: "📋", name: "بروشورات وفلايرات", desc: "مطبوعات تسويقية احترافية لعلامتك التجارية", price: "٥٠٠ د.ع / قطعة" },
            { icon: "🚩", name: "بانرات ولافتات", desc: "بانرات ضخمة للمناسبات والمحلات", price: "٢٥,٠٠٠ د.ع / م²" },
            { icon: "👕", name: "طباعة ملابس", desc: "تيشرتات، كابات، أكواب وكل المواد الدعائية", price: "١٥,٠٠٠ د.ع / قطعة" },
          ].map((s) => (
            <div key={s.name} className="bg-white rounded-2xl p-8 border border-[#e0d8cc] hover:-translate-y-2 hover:border-red-500 hover:shadow-xl transition cursor-pointer">
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-black mb-2">{s.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="bg-[#f5f0e8] px-3 py-1 rounded-full text-sm font-bold inline-block">
                يبدأ من {s.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-8 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-4">كيف يشتغل</div>
          <h2 className="text-5xl font-black mb-16">٤ خطوات وطلبك<br />عند بابك</h2>
          <div className="grid grid-cols-4 gap-8">
            {[
              { num: "١", title: "ارفع الملف", desc: "ارفع الملف اللي تريد طباعته بأي صيغة" },
              { num: "٢", title: "اختار الخدمة", desc: "حدد نوع الطباعة والمقاس والكمية" },
              { num: "٣", title: "ادفع إلكترونياً", desc: "السعر يتحسب تلقائياً وتدفع بأمان" },
              { num: "٤", title: "نوصلك", desc: "نطبع ونوصل الطلب على بابك سريعاً" },
            ].map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center text-2xl font-black text-red-500 mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="text-xl font-black mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white px-8 py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></span>
            <span className="font-black text-xl">كالكوليشن</span>
            <span className="text-sm text-gray-500">Calculation</span>
          </div>
          <div className="text-gray-500 text-sm">© 2025 كالكوليشن — جميع الحقوق محفوظة 🇮🇶</div>
        </div>
      </footer>

    </main>
  );
}