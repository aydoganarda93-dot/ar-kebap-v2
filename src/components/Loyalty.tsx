"use client";

import { motion } from "framer-motion";

export default function Loyalty() {
  return (
    <section id="sadakat" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-xs sm:text-sm text-bakir font-medium tracking-[0.2em] uppercase mb-3 block">
            Ayrıcalıklar Alemi
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-cream">
            Sadakat <span className="text-gold-gradient">Kulübü</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 auto-rows-[220px]">
          {/* Main User Points Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 relative rounded-2xl overflow-hidden border border-white/10 bg-surface-light/40 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between group hover:border-white/20 transition-all duration-500 ease-apple hover:shadow-[0_0_30px_rgba(193,122,58,0.15)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-bakir/10 to-transparent opacity-50 pointer-events-none" />
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-cream mb-1.5">
                  Es Ar Puanlarınız
                </h3>
                <p className="text-cream-muted text-sm max-w-sm">
                  Her siparişinizde biriktirin, özel ayrıcalıkların ve sürpriz lezzetlerin tadını çıkarın.
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-bakir/10 border border-bakir/30 flex items-center justify-center">
                <svg className="w-7 h-7 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
            </div>
            <div className="relative z-10 mt-6 md:mt-0">
              <div className="flex items-end gap-2 mb-3">
                <span className="text-5xl font-heading font-bold text-bakir tabular-nums">450</span>
                <span className="text-cream-muted pb-1 font-medium">puan</span>
              </div>
              <div className="w-full bg-surface-dark rounded-full h-2 mb-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "45%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="bg-bakir h-full rounded-full shadow-[0_0_15px_rgba(193,122,58,0.8)]"
                />
              </div>
              <p className="text-xs text-cream-muted">
                50 puan daha kazanın, bir sonraki porsiyon <span className="text-bakir font-semibold">Lahmacun hediye!</span>
              </p>
            </div>
          </motion.div>

          {/* Campaign Card 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden border border-white/10 bg-surface-light/40 backdrop-blur-xl p-5 flex flex-col justify-between group hover:border-white/20 transition-all duration-500 ease-apple"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-bakir/10 flex items-center justify-center mb-3 group-hover:bg-bakir transition-colors duration-500">
                <svg className="w-[18px] h-[18px] text-bakir group-hover:text-surface-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-heading font-bold text-cream mb-1.5">Öğle Fırsatı</h4>
              <p className="text-cream-muted text-sm">
                Hafta içi 12:00 - 15:00 arası tüm İskender siparişlerinde içecek ikram.
              </p>
            </div>
            <button className="text-sm font-semibold text-bakir tracking-wide uppercase text-left mt-4 hover:text-bakir-light">
              Detaylı Bilgi →
            </button>
          </motion.div>

          {/* Campaign Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-white/10 bg-surface-light/40 backdrop-blur-xl p-5 flex flex-col justify-between group hover:border-white/20 transition-all duration-500 ease-apple"
          >
            <div>
              <div className="w-9 h-9 rounded-full bg-bakir/10 flex items-center justify-center mb-3 group-hover:bg-bakir transition-colors duration-500">
                <svg className="w-[18px] h-[18px] text-bakir group-hover:text-surface-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-heading font-bold text-cream mb-1.5">Aile Boyu Lezzet</h4>
              <p className="text-cream-muted text-sm">
                Hafta sonu 4 kişilik rezervasyonlarda tatlılar bizden hediye.
              </p>
            </div>
            <button className="text-sm font-semibold text-bakir tracking-wide uppercase text-left mt-4 hover:text-bakir-light">
              Rezervasyon Yap →
            </button>
          </motion.div>

          {/* Mobile App Promo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 relative rounded-2xl overflow-hidden border border-white/10 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center p-6 sm:p-8 flex items-center justify-center group"
          >
            <div className="absolute inset-0 bg-surface-dark/90 backdrop-blur-sm group-hover:bg-surface-dark/80 transition-colors duration-500" />
            <div className="relative z-10 text-center max-w-lg">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-cream mb-2">
                Uygulamamızı İndirin
              </h3>
              <p className="text-cream-muted text-sm mb-5">
                Sıra beklemeden sipariş verin, size özel kampanyalardan ilk siz haberdar olun.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="px-5 py-2.5 bg-cream text-surface-dark rounded-full font-bold text-xs tracking-wide hover:bg-cream-muted transition-colors w-full sm:w-auto">
                  App Store
                </button>
                <button className="px-5 py-2.5 bg-bakir text-surface-dark rounded-full font-bold text-xs tracking-wide hover:bg-bakir-light transition-colors w-full sm:w-auto">
                  Google Play
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
