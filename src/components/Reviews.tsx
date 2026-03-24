"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";

const reviews = [
  {
    name: "Burak Boy",
    text: "Tam anlamıyla 10/10.. ürün lezzeti, personelin güler yüzü, ortamın nezihliği, uygun fiyat yüksek performans. Mutlaka denenmeli.",
    rating: 5,
  },
  {
    name: "Şebnem Kara",
    text: "Senelerdir bildiğimiz, güvendiğimiz tat ve hizmet. Yeni yerlerini çok beğendik, yemek mönüsü bol seçenekli, lezzetli, her yer tertemiz. Çalışanlar çok ilgili ve güler yüzlü.",
    rating: 5,
  },
  {
    name: "Sultan Yıldız",
    text: "Yemeklerin hepsini ayrı ayrı deniyorum ve hepsini lezzet, sunum olarak beğeniyorum. Ama eşim asla lahmacunundan vazgeçmiyor. Eskişehir'de yediğim açık ara en iyisi diyor.",
    rating: 5,
  },
  {
    name: "Eylem Küpeli",
    text: "Mekan temiz, yemekler lezzetli, personel özenli ve güler yüzlü. İbrahim Bey'in ilgisi her geldiğimizde iyi ki dedirtiyor. Çocuklara özel tabak-servis ve balon ayrıntısı çok hoş.",
    rating: 5,
  },
  {
    name: "Fatma Koçak Canbaz",
    text: "Senelerdir biliriz burayı. Ailenizle birlikte güvenle yemek yiyebileceğiniz çok şık bir restoran. Tüm personel çok ilgili ve yemekleri kesinlikle bence en lezzetlisi.",
    rating: 5,
  },
  {
    name: "Melda Çelik",
    text: "Ailecek iftarımızı lezzetli yemekler yanında, güler yüzlü ve hızlı hizmeti ayrıca sunumları klasik müzikler eşliğinde keyifli bir Ramazan hatırası oldu.",
    rating: 5,
  },
  {
    name: "Dilara Güven",
    text: "Sürekli geldiğimiz, her seferinde aynı keyfi aldığımız nadir yerlerden biri. Yemekler zaten çok lezzetli ama burayı bizim için özel yapan şey çalışanların ilgisi ve samimiyeti.",
    rating: 5,
  },
  {
    name: "Rana Rüzgar",
    text: "Bugün iftar için Ar Kebap seçimimiz gerçekten çok isabet olmuş. Çok nezih bir ortamda çok güzel müzikler eşliğinde son derece lezzetli yemekleriyle herşey harikaydı.",
    rating: 5,
  },
];

function highlightKeywords(text: string) {
  const keywords = ["güler yüz", "güler yüzlü", "güler yüzü", "ustalık", "lahmacun", "lahmacunundan", "lezzet", "lezzetli", "lezzetlisi"];
  let result = text;
  keywords.forEach((kw) => {
    const regex = new RegExp(`(${kw})`, "gi");
    result = result.replace(regex, `<span class="text-bakir font-semibold">$1</span>`);
  });
  return result;
}

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section id="yorumlar" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-xs sm:text-sm text-bakir font-medium tracking-[0.2em] uppercase mb-3 block">
            Google Yorumları
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-cream">
            Misafirlerimiz <span className="text-gold-gradient">Ne Diyor?</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cards Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            >
              {reviews.map((review, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 px-2 sm:px-4"
                >
                  <div className="max-w-2xl mx-auto p-8 sm:p-12 rounded-2xl border border-bakir/15 bg-surface/60 backdrop-blur-sm text-center">
                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(review.rating)].map((_, j) => (
                        <svg
                          key={j}
                          className="w-5 h-5 text-bakir"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p
                      className="text-base sm:text-lg text-cream/90 leading-relaxed mb-6 italic"
                      dangerouslySetInnerHTML={{
                        __html: `&ldquo;${highlightKeywords(review.text)}&rdquo;`,
                      }}
                    />

                    {/* Name */}
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-bakir/20 border border-bakir/30 flex items-center justify-center text-bakir font-heading font-bold text-sm">
                        {review.name.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-cream">
                        {review.name}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 w-10 h-10 rounded-full border border-bakir/30 bg-surface/80 text-bakir hover:bg-bakir/20 transition-all duration-300 flex items-center justify-center"
            aria-label="Önceki yorum"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 w-10 h-10 rounded-full border border-bakir/30 bg-surface/80 text-bakir hover:bg-bakir/20 transition-all duration-300 flex items-center justify-center"
            aria-label="Sonraki yorum"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "bg-bakir w-6"
                    : "bg-bakir/30 hover:bg-bakir/50"
                }`}
                aria-label={`Yorum ${i + 1}`}
              />
            ))}
          </div>

          {/* Yorum Yaz CTA */}
          <div className="flex justify-center mt-8">
            <a
              href="https://www.google.com/maps/place/ES+AR+KEBAP/@39.7562069,30.4922903,17z/data=!4m8!3m7!1s0x14cc3d57d4c3f549:0x256992c2a39d55f4!8m2!3d39.7562069!4d30.4922903!9m1!1b1!16s"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-bakir/10 border border-bakir/30 rounded-full text-bakir text-sm font-semibold hover:bg-bakir hover:text-surface-dark transition-all duration-300 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              Google&apos;da Yorum Yaz
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
