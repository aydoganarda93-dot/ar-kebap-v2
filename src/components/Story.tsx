"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
  return (
    <section id="hikaye" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-dark-gradient pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs sm:text-sm text-bakir font-medium tracking-[0.2em] uppercase mb-4 block">
              Hikayemiz
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream mb-6 leading-tight">
              <span className="text-gold-gradient">Ustalığın</span> Nesiller
              <br />
              Arası Yolculuğu
            </h2>

            <div className="space-y-4 text-cream-muted leading-relaxed">
              <p>
                Es Ar Kebap, Eskişehir&apos;in en köklü kebapçısı olarak yıllardır aynı{" "}
                <span className="text-bakir font-medium">ustalık</span> ve{" "}
                <span className="text-bakir font-medium">lezzet</span> anlayışıyla
                misafirlerine kapılarını açıyor.
              </p>
              <p>
                Her sabah taze alınan malzemeler, kuşaklardan süzülüp gelen tarifler ve yılların
                tecrübesiyle harmanlanmış bir mutfak... Bizim için kebap sadece bir yemek değil;
                sofraya taşınan bir{" "}
                <span className="text-bakir font-medium">zanaat</span>.
              </p>
              <p>
                Misafirlerimizin{" "}
                <span className="text-bakir font-medium">&ldquo;senelerdir bildiğimiz, güvendiğimiz tat&rdquo;</span>{" "}
                dediği o değişmeyen kalite; ailenizle{" "}
                <span className="text-bakir font-medium">güvenle</span> gelebileceğiniz,{" "}
                <span className="text-bakir font-medium">güler yüzlü</span> bir ekibin sizi
                karşıladığı sıcak bir yuva.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-8 pt-8 border-t border-bakir/15">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-bakir/15 border border-bakir/30 flex items-center justify-center">
                  <svg className="w-6 h-6 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
                  </svg>
                </div>
                <div>
                  <p className="text-cream font-heading font-semibold">Es Ar Kebap Ailesi</p>
                  <p className="text-sm text-cream-muted">Eskişehir • Kuşakların Güveni</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-bakir/15 group">
              <div className="aspect-[4/5] bg-surface relative overflow-hidden">
                {/* Real Photo */}
                <Image
                  src="/images/kebap-usta.jpg"
                  alt="Ustalığın Öyküsü"
                  fill
                  className="object-cover transition-all duration-700 ease-in-out group-hover:scale-105 grayscale group-hover:grayscale-0"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

                {/* Ambient glow & dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/40 to-transparent opacity-80" />

                {/* Pattern background overlay */}
                <div className="absolute inset-0 opacity-5">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        45deg,
                        #C17A3A 0px,
                        #C17A3A 1px,
                        transparent 1px,
                        transparent 40px
                      )`,
                    }}
                  />
                </div>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-24 rounded-full bg-bakir/10 border border-bakir/30 flex items-center justify-center mb-6"
                  >
                    <svg className="w-12 h-12 text-bakir" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                    </svg>
                  </motion.div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-cream mb-3">
                    60+ Yıl
                  </h3>
                  <p className="text-cream-muted text-sm max-w-xs">
                    Aynı tutku, aynı lezzet. Nesiller boyu süren bir kebap geleneği.
                  </p>

                  {/* Stats mini grid */}
                  <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-bakir/10 w-full max-w-sm">
                    <div className="text-center">
                      <p className="text-lg font-heading font-bold text-bakir">3</p>
                      <p className="text-[10px] text-cream-muted uppercase tracking-wider">Nesil</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-heading font-bold text-bakir">∞</p>
                      <p className="text-[10px] text-cream-muted uppercase tracking-wider">Tutku</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-heading font-bold text-bakir">1</p>
                      <p className="text-[10px] text-cream-muted uppercase tracking-wider">Adres</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-bakir/10 blur-2xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-bakir/5 blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
