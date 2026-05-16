'use client'

import { motion } from 'framer-motion'

const marqueeItems = Array(20).fill('•A•T•E•R•A•')

const portfolio = [
  {
    before: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop'
  },
  {
    before: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
  }
]

const reviews = [
  {
    name: 'Анна К.',
    text: 'Неймовірний підхід до деталей. Інтер\'єр виглядає навіть краще ніж на візуалізації.'
  },
  {
    name: 'Ігор М.',
    text: 'Дуже сучасний дизайн та комфортна співпраця. Все було продумано до дрібниць.'
  },
  {
    name: 'Софія Р.',
    text: 'Ми отримали простір мрії. Команда професійно супроводжувала весь ремонт.'
  },
  {
    name: 'Марія Л.',
    text: 'Преміальна подача, красиві рендери та відмінна комунікація протягом проєкту.'
  }
]

const packages = [
  {
    number: '01',
    title: 'Базовий — Креслення',
    price: '10$',
    description: 'Ідеально для тих, хто вже має бачення стилю та потребує професійну технічну документацію для реалізації ремонту.',
    includes: [
      'Повний пакет креслень',
      'План демонтажу та монтажу',
      'План меблів та освітлення',
      'Розміщення розеток і вимикачів',
      'Плани теплої підлоги та сантехніки',
      '2D розгортки стін і меблів',
      'Консультації під час ремонту'
    ]
  },
  {
    number: '02',
    title: 'Стандарт — Візуалізація',
    price: '20$',
    description: 'Повний пакет креслень та фотореалістичні 3D-візуалізації для повного розуміння майбутнього інтер\'єру.',
    includes: [
      '3D-візуалізації всіх приміщень',
      'Підбір матеріалів та кольорової гами',
      'Базова специфікація меблів',
      'Повний технічний альбом',
      'Підбір освітлення та декору'
    ]
  },
  {
    number: '03',
    title: 'Преміум — Дизайн під ключ',
    price: '30$',
    description: 'Повний супровід проєкту від концепції до реалізації. Ви отримуєте готовий простір без зайвих турбот.',
    includes: [
      'Розробка концепції та планування',
      'Фотореалістичні 3D-візуалізації',
      'Комплектація об\'єкта',
      'Авторський нагляд',
      'Контроль реалізації ремонту',
      'Координація всіх процесів',
      'Преміальний супровід клієнта'
    ]
  }
]

export default function AteraInteriorDesign() {
  return (
    <div className="min-h-screen bg-[#f6f1eb] text-neutral-800 overflow-hidden font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/70 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-3oYRFJ8lNtNlEiArPulnY1eGJ8Gi37.png"
              alt="ATERA"
              className="w-12 h-12 object-contain"
            />
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#" className="hover:text-neutral-500 transition-colors">Головна</a>
            <a href="#" className="hover:text-neutral-500 transition-colors">Послуги</a>
            <a href="#" className="hover:text-neutral-500 transition-colors">Проєкти</a>
            <a href="#" className="hover:text-neutral-500 transition-colors">Відгуки</a>
            <a href="#" className="hover:text-neutral-500 transition-colors">Контакти</a>
          </nav>

          <button className="px-6 py-3 rounded-2xl bg-neutral-900 text-white text-sm hover:scale-105 transition-all duration-300">
            Обговорити проєкт
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,181,253,0.25),transparent_35%)]" />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-24 lg:pt-44 lg:pb-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-black/10 bg-white/70 backdrop-blur mb-6 text-sm tracking-wide uppercase shadow-sm">
                ATERA Interior Studio
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight">
                Світлий та сучасний
                <span className="block text-neutral-500">{"дизайн інтер'єру"}</span>
              </h1>

              <p className="mt-8 text-lg text-neutral-600 leading-relaxed max-w-xl">
                {"Повний дизайн-проєкт, 3D-візуалізація та супровід реалізації для квартир, будинків і комерційних просторів."}
              </p>

              <div className="mt-10">
                <button className="px-8 py-4 rounded-2xl bg-neutral-900 text-white font-medium hover:scale-105 transition-all duration-300 shadow-xl">
                  Замовити проєкт
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-square rounded-full overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-13kTRpQHxjDiDTp3snyTjBEBM2KpBh.png"
                  alt="Interior Designer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-8 -left-8 bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white"
              >
                <div className="text-neutral-500 text-sm">
                  Засновниця компанії
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-black/5 bg-white/60 py-4 mb-10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap items-center"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4 font-[family-name:var(--font-archivo)] text-lg tracking-[0.3em] text-neutral-900 font-black">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LUmWKvfsXnnyzNx9aFq8wxn9LXbqTe.png" 
                alt="ATERA" 
                className="w-4 h-4 object-contain"
              />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
            Наші послуги
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold">
            Повний цикл дизайну
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            '3D Візуалізація',
            "Дизайн Інтер'єру",
            'Робочі Креслення',
            'Авторський Супровід'
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-[30px] bg-white/70 backdrop-blur border border-black/5 p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#efe7dc] flex items-center justify-center mb-6 font-medium">
                0{index + 1}
              </div>

              <h3 className="text-2xl font-medium mb-4">
                {service}
              </h3>

              <p className="text-neutral-500 leading-relaxed text-sm">
                Сучасні рішення та преміальна подача кожного проєкту.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-black/5 bg-white/60 py-4 mb-10">
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap items-center"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4 font-[family-name:var(--font-archivo)] text-lg tracking-[0.3em] text-neutral-900 font-black">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LUmWKvfsXnnyzNx9aFq8wxn9LXbqTe.png" 
                alt="ATERA" 
                className="w-4 h-4 object-contain"
              />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Before After */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
              До / Після
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold">
              Трансформація простору
            </h2>
          </motion.div>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {portfolio.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="min-w-[90%] lg:min-w-[60%] bg-white rounded-[36px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] snap-center"
              >
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-[4/5]">
                    <img
                      src={item.before}
                      alt="Before"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-black text-white text-sm">
                      До
                    </div>
                  </div>

                  <div className="relative aspect-[4/5]">
                    <img
                      src={item.after}
                      alt="After"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute top-6 left-6 px-4 py-2 rounded-full bg-white text-black text-sm">
                      Після
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-black/5 bg-white/60 py-4 mb-10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap items-center"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4 font-[family-name:var(--font-archivo)] text-lg tracking-[0.3em] text-neutral-900 font-black">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LUmWKvfsXnnyzNx9aFq8wxn9LXbqTe.png" 
                alt="ATERA" 
                className="w-4 h-4 object-contain"
              />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Packages */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
              Пакети послуг
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold">
              Оберіть формат співпраці
            </h2>
          </motion.div>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="min-w-[90%] lg:min-w-[45%] bg-white/80 backdrop-blur-xl rounded-[40px] p-10 border border-black/5 shadow-[0_20px_60px_rgba(0,0,0,0.06)] snap-center"
              >
                <div className="flex items-start justify-between gap-6 mb-8">
                  <div>
                    <div className="text-sm tracking-[0.3em] text-neutral-400 mb-4">
                      {pkg.number}
                    </div>

                    <h3 className="text-3xl font-semibold leading-tight max-w-md">
                      {pkg.title}
                    </h3>
                  </div>

                  <div className="text-4xl font-semibold whitespace-nowrap">
                    {pkg.price}
                  </div>
                </div>

                <p className="text-neutral-500 leading-relaxed text-lg mb-10 max-w-2xl">
                  {pkg.description}
                </p>

                <div>
                  <div className="text-2xl font-semibold mb-6">
                    Що в�����одить:
                  </div>

                  <div className="space-y-4">
                    {pkg.includes.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-start gap-4 text-neutral-700"
                      >
                        <div className="w-2 h-2 rounded-full bg-neutral-800 mt-3" />
                        <div className="text-lg leading-relaxed">
                          {item}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee after Packages */}
      <div className="overflow-hidden border-y border-black/5 bg-white/60 py-4 mb-10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap items-center"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4 font-[family-name:var(--font-archivo)] text-lg tracking-[0.3em] text-neutral-900 font-black">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LUmWKvfsXnnyzNx9aFq8wxn9LXbqTe.png" 
                alt="ATERA" 
                className="w-4 h-4 object-contain"
              />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Reviews */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
              Відгуки
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold">
              Що кажуть клієнти
            </h2>
          </motion.div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="min-w-[280px] max-w-[280px] h-[280px] snap-center bg-white/80 backdrop-blur-xl rounded-[34px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-black/5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-4xl leading-none text-[#d6c5b4] mb-6">
                    &quot;
                  </div>

                  <p className="text-neutral-600 leading-relaxed text-sm">
                    {review.text}
                  </p>
                </div>

                <div>
                  <div className="w-12 h-12 rounded-full bg-[#efe7dc] mb-4" />

                  <div className="font-medium text-lg">
                    {review.name}
                  </div>

                  <div className="text-sm text-neutral-400">
                    Клієнт ATERA
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-black/5 bg-white/60 py-4 mb-10">
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap items-center"
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-4 font-[family-name:var(--font-archivo)] text-lg tracking-[0.3em] text-neutral-900 font-black">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LUmWKvfsXnnyzNx9aFq8wxn9LXbqTe.png" 
                alt="ATERA" 
                className="w-4 h-4 object-contain"
              />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <section className="px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto rounded-[42px] bg-white p-12 md:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.08)] text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(221,214,254,0.5),transparent_35%)]" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-6">
              ATERA STUDIO
            </p>

            <h2 className="text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto text-balance">
              {"Створимо інтер'єр, у який захочеться повертатись"}
            </h2>

            <p className="max-w-2xl mx-auto mt-8 text-neutral-500 text-lg leading-relaxed">
              Сучасний дизайн, фотореалістична візуалізація та повний супровід реалізації.
            </p>

            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <button className="px-8 py-4 rounded-2xl bg-neutral-900 text-white font-medium hover:scale-105 transition-all duration-300 shadow-xl">
                Залишити заявку
              </button>

              <button className="px-8 py-4 rounded-2xl bg-[#f3ede7] hover:bg-[#ece4dc] transition-all duration-300">
                Instagram
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
