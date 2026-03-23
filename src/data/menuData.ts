export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price?: string;
  image?: string;
  isStar?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  icon?: string; // SVG path for category icon
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  // ═══════════════════════════════════════════
  // 1. ÇORBALAR (16 ürün – fiyatlar ekran görüntülerinden)
  // ═══════════════════════════════════════════
  {
    id: "corbalar",
    name: "Çorbalar",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93z",
    items: [
      { id: "atom", name: "Atom", description: "Özel karışım, doyurucu ve lezzetli çorba.", price: "375 ₺", isStar: false },
      { id: "az-ezogelin", name: "Az Ezogelin", description: "Lezzetli ve taze hazırlanmış.", price: "100 ₺", isStar: false },
      { id: "az-iskembe", name: "Az İşkembe", description: "Lezzetli ve taze hazırlanmış.", price: "185 ₺", isStar: false },
      { id: "az-mercimek", name: "Az Mercimek", description: "Lezzetli ve taze hazırlanmış.", price: "100 ₺", isStar: false },
      { id: "az-paca", name: "Az Paça", description: "Lezzetli ve taze hazırlanmış.", price: "185 ₺", isStar: false },
      { id: "az-tavuk-suyu", name: "Az Tavuk Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "145 ₺", isStar: false },
      { id: "bamya", name: "Bamya", description: "Lezzetli ve taze hazırlanmış.", price: "300 ₺", isStar: false },
      { id: "dil-corba", name: "Dil Çorba", description: "Lezzetli ve taze hazırlanmış.", price: "130 ₺", isStar: false },
      { id: "ezogelin", name: "Ezogelin Çorbası", description: "Lezzetli ve taze hazırlanmış.", price: "150 ₺", isStar: false },
      { id: "iskembe", name: "İşkembe", description: "Lezzetli ve taze hazırlanmış.", price: "240 ₺", isStar: false },
      { id: "mercimek", name: "Mercimek Çorbası", description: "Lezzetli ve taze hazırlanmış.", price: "150 ₺", isStar: false },
      { id: "paca", name: "Paça", description: "Lezzetli ve taze hazırlanmış.", price: "240 ₺", isStar: false },
      { id: "sorpa", name: "Sorpa", description: "Lezzetli ve taze hazırlanmış.", price: "300 ₺", isStar: false },
      { id: "tavuk-suyu", name: "Tavuk Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "190 ₺", isStar: false },
      { id: "tereyag", name: "Tereyağ", description: "Lezzetli ve taze hazırlanmış.", price: "80 ₺", isStar: false },
      { id: "yayla", name: "Yayla", description: "Lezzetli ve taze hazırlanmış.", price: "110 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 2. ET DÖNERLER (5 ürün – fiyatlar ekran görüntülerinden)
  // ═══════════════════════════════════════════
  {
    id: "et-donerler",
    name: "Et Dönerler",
    items: [
      { id: "iskender-doner", name: "İskender", description: "Tereyağlı, yoğurtlu, özel soslu iskender.", price: "565 ₺", image: "/images/iskender-1.jpg", isStar: true },
      { id: "et-doner-kasarli-durum", name: "Et Döner Kaşarlı Dürüm", description: "Kaşarlı, taze lavaşta et döner.", price: "615 ₺", isStar: false },
      { id: "et-doner-sade", name: "Et Döner Sade", description: "Lezzetli ve taze hazırlanmış.", price: "565 ₺", isStar: false },
      { id: "pilav-ustu-doner", name: "Pilav Üstü Döner", description: "Pirinç pilavı üzerinde bol et döner.", price: "615 ₺", isStar: false },
      { id: "yogurtlu-doner", name: "Yoğurtlu Döner", description: "Yoğurt yatağında servis edilen et döner.", price: "565 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 3. KEBAPLAR (28 ürün)
  // Fiyatlar henüz gelmedi – görseller gelince eklenecek
  // ═══════════════════════════════════════════
  {
    id: "kebaplar",
    name: "Kebaplar",
    items: [
      { id: "adana-kebap", name: "Adana Kebap", description: "Zırh kıymasıyla hazırlanan acılı efsane.", price: "565 ₺", isStar: false },
      { id: "ar-1-menu", name: "Ar 1 Menü", description: "İskender + Kola.", price: "590 ₺", isStar: false },
      { id: "ar-2-menu", name: "Ar 2 Menü", description: "Adana Kebap + Ayran.", price: "590 ₺", isStar: false },
      { id: "ar-3-menu", name: "Ar 3 Menü", description: "Ekmek arası köfte + Ayran.", price: "440 ₺", isStar: false },
      { id: "ar-4-menu", name: "Ar 4 Menü", description: "2 adet Lahmacun + Ayran.", price: "440 ₺", isStar: false },
      { id: "balaban-kebap", name: "Balaban Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "685 ₺", isStar: false },
      { id: "balaban-kofte", name: "Balaban Köfte", description: "Lezzetli ve taze hazırlanmış.", price: "575 ₺", isStar: false },
      { id: "beyti-lokma", name: "Beyti Lokma Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "615 ₺", isStar: true },
      { id: "coban-kavurma", name: "Çoban Kavurma", description: "Lezzetli ve taze hazırlanmış.", price: "825 ₺", isStar: false },
      { id: "domatesli-kebap", name: "Domatesli Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "610 ₺", isStar: false },
      { id: "ekmek-arasi-kofte", name: "Ekmek Arası Köfte", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "izgara-kofte", name: "Izgara Köfte", description: "Lezzetli ve taze hazırlanmış.", price: "490 ₺", isStar: false },
      { id: "kaburga-kebap", name: "Kaburga Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "875 ₺", isStar: false },
      { id: "karisik-izgara", name: "Karışık Izgara", description: "Lezzetli ve taze hazırlanmış.", price: "990 ₺", isStar: true },
      { id: "kuzu-pirzola", name: "Kuzu Pirzola", description: "Lezzetli ve taze hazırlanmış.", price: "890 ₺", isStar: false },
      { id: "lokma-kebap-adanadan", name: "Lokma Kebap Adanadan", description: "Lezzetli ve taze hazırlanmış.", price: "590 ₺", isStar: false },
      { id: "lokum-kebap", name: "Lokum Kebap", description: "Ağızda dağılan yumuşacık et, özel marine.", price: "960 ₺", image: "/images/lokum-kebap-1.jpg", isStar: true },
      { id: "patlicanli-kebap", name: "Patlıcanlı Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "725 ₺", isStar: false },
      { id: "pirzola", name: "Pirzola", description: "Lezzetli ve taze hazırlanmış.", price: "890 ₺", isStar: false },
      { id: "sis-kebap", name: "Şiş Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "770 ₺", isStar: false },
      { id: "tavuk-kanat", name: "Tavuk Kanat", description: "Lezzetli ve taze hazırlanmış.", price: "565 ₺", isStar: false },
      { id: "tavuk-sis", name: "Tavuk Şiş", description: "Lezzetli ve taze hazırlanmış.", price: "530 ₺", isStar: false },
      { id: "tepsi-kebap", name: "Tepsi Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "2.400 ₺", isStar: false },
      { id: "urfa-kebap", name: "Urfa Kebap", description: "Acısız, tam kıvamında klasik lezzet.", price: "565 ₺", isStar: false },
      { id: "urfa-lokma", name: "Urfa Lokma", description: "Lezzetli ve taze hazırlanmış.", price: "590 ₺", isStar: false },
      { id: "yogurtlu-izgara-kofte", name: "Yoğurtlu Izgara Köfte", description: "Lezzetli ve taze hazırlanmış.", price: "490 ₺", isStar: false },
      { id: "yogurtlu-sis-kebap", name: "Yoğurtlu Şiş Kebap", description: "Lezzetli ve taze hazırlanmış.", price: "770 ₺", isStar: false },
      { id: "yogurtlu-urfa", name: "Yoğurtlu Urfa Kebabı", description: "Lezzetli ve taze hazırlanmış.", price: "565 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 4. FIRINDA ÜRÜNLER (24 ürün)
  // ═══════════════════════════════════════════
  {
    id: "firinda",
    name: "Fırında Ürünler",
    items: [
      { id: "ar-kebap-pide", name: "Ar Kebap Pide", description: "Lezzetli ve taze hazırlanmış.", price: "680 ₺", isStar: false },
      { id: "bahar-pide", name: "Bahar Pide", description: "Lezzetli ve taze hazırlanmış.", price: "390 ₺", isStar: false },
      { id: "findik-lahmacun", name: "Fındık Lahmacun", description: "Lezzetli ve taze hazırlanmış.", price: "145 ₺", isStar: false },
      { id: "kapali-kasarli-pide", name: "Kapalı Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "430 ₺", isStar: false },
      { id: "karisik-pide", name: "Karışık Pide", description: "Lezzetli ve taze hazırlanmış.", price: "575 ₺", isStar: false },
      { id: "karisik-pizza", name: "Karışık Pizza", description: "Lezzetli ve taze hazırlanmış.", price: "560 ₺", isStar: false },
      { id: "kasar-farki-firinda", name: "Kaşar Farkı", description: "Lezzetli ve taze hazırlanmış.", price: "85 ₺", isStar: false },
      { id: "kasarli-lahmacun", name: "Kaşarlı Lahmacun", description: "Lezzetli ve taze hazırlanmış.", price: "250 ₺", isStar: false },
      { id: "kasarli-pastirmali-pide", name: "Kaşarlı Pastırmalı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "590 ₺", isStar: false },
      { id: "kasarli-pide", name: "Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "430 ₺", isStar: false },
      { id: "kiymali-kasarli-pide", name: "Kıymalı Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "410 ₺", isStar: false },
      { id: "kiymali-pide", name: "Kıymalı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "375 ₺", isStar: false },
      { id: "kusbasili-kasarli-pide", name: "Kuşbaşılı Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "525 ₺", isStar: false },
      { id: "kusbasili-pide", name: "Kuşbaşılı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "490 ₺", isStar: false },
      { id: "lahmacun", name: "Lahmacun", description: "Eskişehir'in efsanesi. Çıtır hamur, bol malzeme.", price: "195 ₺", image: "/images/lahmacun-1.jpg", isStar: true },
      { id: "lavas", name: "Lavaş", description: "Lezzetli ve taze hazırlanmış.", price: "50 ₺", isStar: false },
      { id: "milenyum-pide", name: "Milenyum Pide", description: "Lezzetli ve taze hazırlanmış.", price: "625 ₺", isStar: false },
      { id: "ozel-lahmacun", name: "Özel Lahmacun", description: "Lezzetli ve taze hazırlanmış.", price: "300 ₺", isStar: true },
      { id: "peynirli-kasarli-pide", name: "Peynirli Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "430 ₺", isStar: false },
      { id: "peynirli-pide", name: "Peynirli Pide", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "ramazan-pidesi", name: "Ramazan Pidesi", description: "Lezzetli ve taze hazırlanmış.", price: "80 ₺", isStar: false },
      { id: "sucuklu-kasarli-pide", name: "Sucuklu Kaşarlı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "575 ₺", isStar: false },
      { id: "tirnakli-pide", name: "Tırnaklı Pide", description: "Lezzetli ve taze hazırlanmış.", price: "50 ₺", isStar: false },
      { id: "yumurta-farki", name: "Yumurta Farkı", description: "Lezzetli ve taze hazırlanmış.", price: "70 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 5. DÜRÜMLER (10 ürün)
  // ═══════════════════════════════════════════
  {
    id: "durumler",
    name: "Dürümler",
    items: [
      { id: "adana-durum", name: "Adana Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "565 ₺", isStar: false },
      { id: "az-adana-durum", name: "Az Adana Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "az-izgara-kofte-durum", name: "Az Izgara Köfte Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "az-kuzu-sis-durum", name: "Az Kuzu Şiş Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "400 ₺", isStar: false },
      { id: "az-tavuk-sis-durum", name: "Az Tavuk Şiş Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "az-urfa-durum", name: "Az Urfa Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "350 ₺", isStar: false },
      { id: "izgara-kofte-durum", name: "Izgara Köfte Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "490 ₺", isStar: false },
      { id: "kuzu-sis-durum", name: "Kuzu Şiş Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "770 ₺", isStar: false },
      { id: "tavuk-sis-durum", name: "Tavuk Şiş Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "530 ₺", isStar: false },
      { id: "urfa-durum", name: "Urfa Dürüm", description: "Lezzetli ve taze hazırlanmış.", price: "565 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 6. NAZİK VE SAÇ (16 ürün)
  // ═══════════════════════════════════════════
  {
    id: "nazik-sac",
    name: "Nazik ve Saç",
    items: [
      { id: "adana-ali-nazik", name: "Adana Ali Nazik", description: "Lezzetli ve taze hazırlanmış.", price: "675 ₺", isStar: true },
      { id: "adana-ezmeli", name: "Adana Ezmeli", description: "Lezzetli ve taze hazırlanmış.", price: "675 ₺", isStar: false },
      { id: "beyti-kebap-ezmeli", name: "Beyti Kebap Ezmeli", description: "Lezzetli ve taze hazırlanmış.", price: "695 ₺", isStar: false },
      { id: "beyti-lokma-ali-nazik", name: "Beyti Lokma Ali Nazik", description: "Lezzetli ve taze hazırlanmış.", price: "695 ₺", isStar: false },
      { id: "karisik-konfor", name: "Karışık Konfor", description: "Lezzetli ve taze hazırlanmış.", price: "690 ₺", isStar: false },
      { id: "kasar-farki-nazik", name: "Kaşar Farkı", description: "Lezzetli ve taze hazırlanmış.", price: "85 ₺", isStar: false },
      { id: "kofte-konfor", name: "Köfte Konfor", description: "Lezzetli ve taze hazırlanmış.", price: "595 ₺", isStar: false },
      { id: "kuzu-sac-kavurma", name: "Kuzu Saç Kavurma", description: "Lezzetli ve taze hazırlanmış.", price: "825 ₺", isStar: true },
      { id: "sac-kavurma", name: "Saç Kavurma", description: "Lezzetli ve taze hazırlanmış.", price: "685 ₺", isStar: false },
      { id: "sis-ali-nazik", name: "Şiş Ali Nazik", description: "Lezzetli ve taze hazırlanmış.", price: "825 ₺", isStar: false },
      { id: "sis-ezmeli", name: "Şiş Ezmeli", description: "Lezzetli ve taze hazırlanmış.", price: "825 ₺", isStar: false },
      { id: "sis-konfor", name: "Şiş Konfor", description: "Lezzetli ve taze hazırlanmış.", price: "825 ₺", isStar: false },
      { id: "tavuk-konfor", name: "Tavuk Konfor", description: "Lezzetli ve taze hazırlanmış.", price: "595 ₺", isStar: false },
      { id: "tavuk-sac-kavurma", name: "Tavuk Saç Kavurma", description: "Lezzetli ve taze hazırlanmış.", price: "575 ₺", isStar: false },
      { id: "tavuk-sis-ali-nazik", name: "Tavuk Şiş Ali Nazik", description: "Lezzetli ve taze hazırlanmış.", price: "675 ₺", isStar: false },
      { id: "tavuk-sis-ezmeli", name: "Tavuk Şiş Ezmeli", description: "Lezzetli ve taze hazırlanmış.", price: "675 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 7. TATLILAR (15 ürün)
  // ═══════════════════════════════════════════
  {
    id: "tatlilar",
    name: "Tatlılar",
    items: [
      { id: "cevizli-gullac", name: "Cevizli Güllaç", description: "Lezzetli ve taze hazırlanmış.", price: "150 ₺", isStar: false },
      { id: "dondurma-farki", name: "Dondurma Farkı", description: "Lezzetli ve taze hazırlanmış.", price: "185 ₺", isStar: false },
      { id: "ekmek-kadayifi", name: "Ekmek Kadayıfı", description: "Lezzetli ve taze hazırlanmış.", price: "175 ₺", isStar: false },
      { id: "firinda-sutlac", name: "Fırında Sütlaç", description: "Lezzetli ve taze hazırlanmış.", price: "240 ₺", isStar: false },
      { id: "kabak-tatlisi", name: "Kabak Tatlısı", description: "Lezzetli ve taze hazırlanmış.", price: "245 ₺", isStar: false },
      { id: "kabak-tatlisi-kg", name: "Kabak Tatlısı (kg)", description: "Lezzetli ve taze hazırlanmış.", price: "475 ₺", isStar: false },
      { id: "katmer", name: "Katmer", description: "Lezzetli ve taze hazırlanmış.", price: "275 ₺", isStar: true },
      { id: "kaymak-farki", name: "Kaymak Farkı", description: "Lezzetli ve taze hazırlanmış.", price: "185 ₺", isStar: false },
      { id: "kunefe", name: "Künefe", description: "Özel peyniriyle fırından sıcak çıkan lezzet.", price: "245 ₺", isStar: true },
      { id: "parfe", name: "Parfe", description: "Lezzetli ve taze hazırlanmış.", price: "110 ₺", isStar: false },
      { id: "sutlac", name: "Sütlaç", description: "Lezzetli ve taze hazırlanmış.", price: "240 ₺", isStar: false },
      { id: "sutlu-tatlilar", name: "Sütlü Tatlılar", description: "Lezzetli ve taze hazırlanmış.", price: "200 ₺", isStar: false },
      { id: "tahin", name: "Tahin", description: "Lezzetli ve taze hazırlanmış.", price: "50 ₺", isStar: false },
      { id: "tiramisu", name: "Tiramisu", description: "Lezzetli ve taze hazırlanmış.", price: "110 ₺", isStar: false },
      { id: "top-dondurma", name: "Top Dondurma", description: "Lezzetli ve taze hazırlanmış.", price: "185 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 8. İÇECEKLER (13 ürün)
  // ═══════════════════════════════════════════
  {
    id: "icecekler",
    name: "İçecekler",
    items: [
      { id: "cay", name: "Çay", description: "Demli Türk çayı.", price: "85 ₺", isStar: false },
      { id: "fanta", name: "Fanta", description: "Lezzetli ve taze hazırlanmış.", price: "90 ₺", isStar: false },
      { id: "karisik-meyve-suyu", name: "Karışık Meyve Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "135 ₺", isStar: false },
      { id: "komposto", name: "Komposto", description: "Lezzetli ve taze hazırlanmış.", price: "90 ₺", isStar: false },
      { id: "portakal-suyu", name: "Portakal Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "200 ₺", isStar: false },
      { id: "soda", name: "Soda", description: "Lezzetli ve taze hazırlanmış.", price: "55 ₺", isStar: false },
      { id: "sprite", name: "Sprite", description: "Lezzetli ve taze hazırlanmış.", price: "90 ₺", isStar: false },
      { id: "su", name: "Su", description: "Lezzetli ve taze hazırlanmış.", price: "35 ₺", isStar: false },
      { id: "salgam", name: "Şalgam", description: "Acılı ve ferahlatıcı.", price: "90 ₺", isStar: false },
      { id: "seftali-suyu", name: "Şeftali Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "90 ₺", isStar: false },
      { id: "sira", name: "Şıra", description: "Taze üzüm şırası.", price: "90 ₺", isStar: false },
      { id: "turk-kahvesi", name: "Türk Kahvesi", description: "Geleneksel Türk kahvesi.", price: "135 ₺", isStar: false },
      { id: "visne-suyu", name: "Vişne Suyu", description: "Lezzetli ve taze hazırlanmış.", price: "90 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 9. MEZELER & YANLAR (16 ürün)
  // ═══════════════════════════════════════════
  {
    id: "mezeler",
    name: "Mezeler & Yanlar",
    items: [
      { id: "aci-ezme", name: "Acı Ezme", description: "İnce kıyım domates, biber ve nefis baharatlar.", price: "250 ₺", isStar: false },
      { id: "az-bulgur-pilavi", name: "Az Bulgur Pilavı", description: "Lezzetli ve taze hazırlanmış.", price: "100 ₺", isStar: false },
      { id: "az-pirinc-pilavi", name: "Az Pirinç Pilavı", description: "Lezzetli ve taze hazırlanmış.", price: "100 ₺", isStar: false },
      { id: "bulgur-pilavi", name: "Bulgur Pilavı", description: "Lezzetli ve taze hazırlanmış.", price: "165 ₺", isStar: false },
      { id: "cacik", name: "Cacık", description: "Lezzetli ve taze hazırlanmış.", price: "200 ₺", isStar: false },
      { id: "haydari", name: "Haydari", description: "Sarımsaklı, naneli süzme yoğurt.", price: "250 ₺", isStar: false },
      { id: "icli-kofte-kizartma", name: "İçli Köfte Kızartma", description: "Cevizli, kıymalı çıtır içli köfte.", price: "185 ₺", isStar: false },
      { id: "patates-kizartmasi", name: "Patates Kızartması", description: "Çıtır patates.", price: "215 ₺", isStar: false },
      { id: "pirinc-pilavi", name: "Pirinç Pilavı", description: "Lezzetli ve taze hazırlanmış.", price: "165 ₺", isStar: false },
      { id: "tam-hindi-dolma", name: "Tam Hindi Dolma + 3 Meze", description: "Lezzetli ve taze hazırlanmış.", price: "5.500 ₺", isStar: true },
      { id: "tam-kaz-pilav-ustu", name: "Tam Kaz Pilav Üstü + 3 Meze", description: "Lezzetli ve taze hazırlanmış.", price: "6.500 ₺", isStar: true },
      { id: "tam-tavuk-dolma", name: "Tam Tavuk Dolma + 3 Meze", description: "Lezzetli ve taze hazırlanmış.", price: "2.500 ₺", isStar: false },
      { id: "yarim-hindi-dolma", name: "Yarım Hindi Dolma + 3 Meze", description: "Lezzetli ve taze hazırlanmış.", price: "4.000 ₺", isStar: false },
      { id: "yarim-kaz-pilav-ustu", name: "Yarım Kaz Pilav Üstü + 3 Meze", description: "Lezzetli ve taze hazırlanmış.", price: "3.250 ₺", isStar: false },
      { id: "yogurt", name: "Yoğurt", description: "Taze süzme yoğurt.", price: "185 ₺", isStar: false },
    ],
  },

  // ═══════════════════════════════════════════
  // 10. SALATALAR (6 ürün)
  // ═══════════════════════════════════════════
  {
    id: "salatalar",
    name: "Salatalar",
    items: [
      { id: "coban-salata", name: "Çoban Salata", description: "Taze domates, salatalık, biber.", price: "150 ₺", isStar: false },
      { id: "gavurdag-salata", name: "Gavurdağ Salata", description: "Cevizli, nar ekşili, ince kıyım domates salatası.", price: "225 ₺", isStar: true },
      { id: "kasik-salata", name: "Kaşık Salata", description: "Taze yeşillikler, nar ekşisi ve zeytinyağı ile.", price: "150 ₺", isStar: false },
      { id: "kasik-sogus", name: "Kaşık Söğüş", description: "Lezzetli ve taze hazırlanmış.", price: "150 ₺", isStar: false },
      { id: "mevsim-salata", name: "Mevsim Salata", description: "Taptaze mevsim yeşilliklerinden oluşan karışım.", price: "150 ₺", isStar: false },
      { id: "yesil-salata", name: "Yeşil Salata", description: "Taze yeşil yapraklı salata.", price: "150 ₺", isStar: false },
    ],
  },
];
