"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="iletisim" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-xs sm:text-sm text-bakir font-medium tracking-[0.2em] uppercase mb-3 block">
            Bize Ulaşın
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream">
            Sizi <span className="text-gold-gradient">Ağırlamaya</span> Hazırız
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-bakir/15 h-80 sm:h-96 lg:h-full min-h-[350px]"
          >
            <iframe
              src="https://maps.google.com/maps?q=ES+AR+KEBAP,+B%C3%BCy%C3%BCkdere,+Atat%C3%BCrk+Blv.+No:261+D:A,+26040+Odunpazar%C4%B1/Eski%C5%9Fehir&t=&z=16&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Es Ar Kebap Konum"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 rounded-xl border border-bakir/10 bg-surface/50 hover:border-bakir/25 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-bakir/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-cream mb-1">Adres</h3>
                  <p className="text-sm text-cream-muted leading-relaxed">
                    Büyükdere, Atatürk Blv. 261/A,
                    <br />
                    26040 Odunpazarı/Eskişehir
                  </p>
                </div>
              </div>

              {/* Phone */}
              <a
                href="tel:+905377782121"
                className="flex items-start gap-4 p-5 rounded-xl border border-bakir/10 bg-surface/50 hover:border-bakir/25 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-bakir/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-cream mb-1">Telefon</h3>
                  <p className="text-sm text-cream-muted group-hover:text-bakir transition-colors duration-300">
                    0537 778 21 21
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:info@esarkebap.com"
                className="flex items-start gap-4 p-5 rounded-xl border border-bakir/10 bg-surface/50 hover:border-bakir/25 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-bakir/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-cream mb-1">E-posta</h3>
                  <p className="text-sm text-cream-muted group-hover:text-bakir transition-colors duration-300">
                    info@esarkebap.com
                  </p>
                </div>
              </a>

              {/* Hours */}
              <div className="flex items-start gap-4 p-5 rounded-xl border border-bakir/10 bg-surface/50 hover:border-bakir/25 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-bakir/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-cream mb-1">Çalışma Saatleri</h3>
                  <p className="text-sm text-cream-muted">
                    Pazartesi – Pazar | 11:30 – 22:00
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/905377782121?text=Merhaba%2C%20rezervasyon%20yapmak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                id="contact-cta-whatsapp"
                className="flex-1 inline-flex items-center justify-center gap-3 bg-bakir hover:bg-bakir-light text-surface-dark px-6 py-4 rounded-xl text-base font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-bakir/20"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Rezervasyon
              </a>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=39.7562069,30.4922903&destination_place_id=ChIJSfXD1Vc9zBQR9FWdo8KSaSU"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-cta-directions"
                className="flex-1 inline-flex items-center justify-center gap-3 border border-bakir/40 hover:border-bakir bg-bakir/5 hover:bg-bakir/10 text-cream px-6 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:scale-[1.02]"
              >
                <svg className="w-5 h-5 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Yol Tarifi Al
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
