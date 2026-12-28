import { PrismaClient, Category } from "@prisma/client";

const prisma = new PrismaClient();

type SeedItem = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  os?: string;
  basePrice: number; // USD da
  description: string;
  specs: Record<string, string>;
  image: string;
};

const SMARTPHONES: SeedItem[] = [
  ["iphone-16-pro-max", "iPhone 16 Pro Max", "Apple", "iOS", 1199, "A18 Pro, 6.9\" OLED, 256GB"],
  ["iphone-16-pro", "iPhone 16 Pro", "Apple", "iOS", 999, "A18 Pro, 6.3\" OLED, 128GB"],
  ["iphone-16-plus", "iPhone 16 Plus", "Apple", "iOS", 899, "A18, 6.7\" OLED, 128GB"],
  ["iphone-16", "iPhone 16", "Apple", "iOS", 799, "A18, 6.1\" OLED, 128GB"],
  ["iphone-15-pro-max", "iPhone 15 Pro Max", "Apple", "iOS", 1049, "A17 Pro, Titan, 256GB"],
  ["iphone-15-pro", "iPhone 15 Pro", "Apple", "iOS", 899, "A17 Pro, Titan, 128GB"],
  ["iphone-15", "iPhone 15", "Apple", "iOS", 699, "A16 Bionic, 128GB"],
  ["iphone-14-pro-max", "iPhone 14 Pro Max", "Apple", "iOS", 799, "A16 Bionic, 256GB"],
  ["iphone-14", "iPhone 14", "Apple", "iOS", 549, "A15 Bionic, 128GB"],
  ["iphone-13", "iPhone 13", "Apple", "iOS", 449, "A15 Bionic, 128GB"],
  ["galaxy-s25-ultra", "Samsung Galaxy S25 Ultra", "Samsung", "Android", 1299, "Snapdragon 8 Elite, 200MP, 256GB"],
  ["galaxy-s25-plus", "Samsung Galaxy S25+", "Samsung", "Android", 999, "Snapdragon 8 Elite, 6.7\", 256GB"],
  ["galaxy-s25", "Samsung Galaxy S25", "Samsung", "Android", 799, "Snapdragon 8 Elite, 6.2\", 128GB"],
  ["galaxy-s24-ultra", "Samsung Galaxy S24 Ultra", "Samsung", "Android", 1049, "Snapdragon 8 Gen 3, S-Pen, 256GB"],
  ["galaxy-s24-fe", "Samsung Galaxy S24 FE", "Samsung", "Android", 599, "Exynos 2400e, 128GB"],
  ["galaxy-z-fold-6", "Samsung Galaxy Z Fold 6", "Samsung", "Android", 1799, "Buklanuvchi 7.6\" AMOLED, 256GB"],
  ["galaxy-z-flip-6", "Samsung Galaxy Z Flip 6", "Samsung", "Android", 999, "Buklanuvchi ixcham, 256GB"],
  ["galaxy-a55", "Samsung Galaxy A55 5G", "Samsung", "Android", 379, "Exynos 1480, 120Hz, 128GB"],
  ["galaxy-a35", "Samsung Galaxy A35 5G", "Samsung", "Android", 289, "Exynos 1380, 120Hz, 128GB"],
  ["pixel-9-pro-xl", "Google Pixel 9 Pro XL", "Google", "Android", 1099, "Tensor G4, 6.8\" LTPO, 128GB"],
  ["pixel-9-pro", "Google Pixel 9 Pro", "Google", "Android", 999, "Tensor G4, 6.3\" LTPO, 128GB"],
  ["pixel-9", "Google Pixel 9", "Google", "Android", 749, "Tensor G4, AI kamera, 128GB"],
  ["pixel-8a", "Google Pixel 8a", "Google", "Android", 449, "Tensor G3, 120Hz, 128GB"],
  ["xiaomi-15-ultra", "Xiaomi 15 Ultra", "Xiaomi", "Android", 1199, "Leica kamera, Snapdragon 8 Elite"],
  ["xiaomi-14t-pro", "Xiaomi 14T Pro", "Xiaomi", "Android", 649, "Dimensity 9300+, 144Hz, 256GB"],
  ["xiaomi-14", "Xiaomi 14", "Xiaomi", "Android", 699, "Leica, Snapdragon 8 Gen 3, 256GB"],
  ["redmi-note-14-pro", "Redmi Note 14 Pro+ 5G", "Xiaomi", "Android", 359, "200MP, 120W quvvatlash, 256GB"],
  ["poco-f6-pro", "POCO F6 Pro", "Xiaomi", "Android", 479, "Snapdragon 8 Gen 2, 120Hz, 256GB"],
  ["oneplus-13", "OnePlus 13", "OnePlus", "Android", 899, "Snapdragon 8 Elite, 6000mAh"],
  ["oneplus-12r", "OnePlus 12R", "OnePlus", "Android", 479, "Snapdragon 8 Gen 2, 100W"],
].map(([slug, name, brand, os, basePrice, desc]) => ({
  slug: slug as string,
  name: name as string,
  brand: brand as string,
  category: "SMARTPHONE" as Category,
  os: os as string,
  basePrice: basePrice as number,
  description: `${name} — ${desc}. Rasmiy kafolat va 3D ko‘rinish.`,
  specs: { OS: os as string, Xususiyat: desc as string },
  image: "/images/smartphone.png",
}));

const LAPTOPS: SeedItem[] = [
  ["macbook-pro-16-m4-max", "MacBook Pro 16\" M4 Max", "Apple", "macOS", 3499, "LAPTOP_APPLE", "36GB RAM, 1TB SSD, Liquid Retina XDR"],
  ["macbook-pro-16-m4-pro", "MacBook Pro 16\" M4 Pro", "Apple", "macOS", 2499, "LAPTOP_APPLE", "24GB RAM, 512GB SSD"],
  ["macbook-pro-14-m4-pro", "MacBook Pro 14\" M4 Pro", "Apple", "macOS", 1999, "LAPTOP_APPLE", "24GB RAM, 512GB SSD"],
  ["macbook-pro-14-m4", "MacBook Pro 14\" M4", "Apple", "macOS", 1599, "LAPTOP_APPLE", "16GB RAM, 512GB SSD"],
  ["macbook-air-15-m3", "MacBook Air 15\" M3", "Apple", "macOS", 1299, "LAPTOP_APPLE", "16GB RAM, 256GB SSD"],
  ["macbook-air-13-m3", "MacBook Air 13\" M3", "Apple", "macOS", 1099, "LAPTOP_APPLE", "16GB RAM, 256GB SSD"],
  ["macbook-air-13-m2", "MacBook Air 13\" M2", "Apple", "macOS", 899, "LAPTOP_APPLE", "8GB RAM, 256GB SSD"],
  ["macbook-pro-14-m3-max", "MacBook Pro 14\" M3 Max", "Apple", "macOS", 2899, "LAPTOP_APPLE", "36GB RAM, 1TB SSD"],
  ["asus-rog-zephyrus-g16", "ASUS ROG Zephyrus G16", "ASUS", "Windows", 2299, "LAPTOP_WINDOWS", "RTX 4070, Core Ultra 9, OLED"],
  ["asus-rog-zephyrus-g14", "ASUS ROG Zephyrus G14", "ASUS", "Windows", 1599, "LAPTOP_WINDOWS", "RTX 4060, Ryzen 9, 120Hz OLED"],
  ["asus-zenbook-14-oled", "ASUS Zenbook 14 OLED", "ASUS", "Windows", 999, "LAPTOP_WINDOWS", "Core Ultra 7, 16GB RAM, 1TB SSD"],
  ["asus-vivobook-s15", "ASUS Vivobook S 15 OLED", "ASUS", "Windows", 849, "LAPTOP_WINDOWS", "Snapdragon X Elite, 16GB RAM"],
  ["lenovo-legion-pro-7i", "Lenovo Legion Pro 7i", "Lenovo", "Windows", 2499, "LAPTOP_WINDOWS", "RTX 4080, Core i9-14900HX, 32GB"],
  ["lenovo-legion-5-slim", "Lenovo Legion Slim 5", "Lenovo", "Windows", 1349, "LAPTOP_WINDOWS", "RTX 4060, Ryzen 7, 16GB RAM"],
  ["lenovo-thinkpad-x1-carbon", "Lenovo ThinkPad X1 Carbon G12", "Lenovo", "Windows", 1699, "LAPTOP_WINDOWS", "Core Ultra 7, 16GB, Biznes klass"],
  ["lenovo-yoga-pro-9i", "Lenovo Yoga Pro 9i", "Lenovo", "Windows", 1699, "LAPTOP_WINDOWS", "RTX 4050, 3.2K Mini-LED"],
  ["lenovo-ideapad-slim-3", "Lenovo IdeaPad Slim 3 i5", "Lenovo", "Windows", 599, "LAPTOP_WINDOWS", "Core i5-13420H, 16GB RAM, 512GB SSD"],
  ["dell-xps-16", "Dell XPS 16", "Dell", "Windows", 1899, "LAPTOP_WINDOWS", "Core Ultra 7, RTX 4060, OLED"],
  ["dell-xps-14", "Dell XPS 14", "Dell", "Windows", 1499, "LAPTOP_WINDOWS", "Core Ultra 7, 16GB RAM, 512GB"],
  ["dell-xps-13", "Dell XPS 13", "Dell", "Windows", 1099, "LAPTOP_WINDOWS", "Core Ultra 5, 16GB RAM, 512GB"],
  ["hp-spectre-x360-14", "HP Spectre x360 14", "HP", "Windows", 1399, "LAPTOP_WINDOWS", "2-in-1 OLED, Core Ultra 7"],
  ["hp-omen-16", "HP Omen 16 Gaming", "HP", "Windows", 1299, "LAPTOP_WINDOWS", "RTX 4060, i7-14700HX, 16GB"],
  ["hp-pavilion-plus-14", "HP Pavilion Plus 14", "HP", "Windows", 799, "LAPTOP_WINDOWS", "OLED, Ryzen 7, 16GB RAM"],
  ["acer-predator-helios-16", "Acer Predator Helios 16", "Acer", "Windows", 1799, "LAPTOP_WINDOWS", "RTX 4070, i9-14900HX, 240Hz"],
  ["acer-swift-go-14", "Acer Swift Go 14", "Acer", "Windows", 749, "LAPTOP_WINDOWS", "OLED, Core Ultra 5, 16GB"],
  ["msi-stealth-16-ai", "MSI Stealth 16 AI Studio", "MSI", "Windows", 1999, "LAPTOP_WINDOWS", "RTX 4070, Core Ultra 9, 32GB"],
  ["msi-katana-15", "MSI Katana 15", "MSI", "Windows", 1099, "LAPTOP_WINDOWS", "RTX 4060, i7-13620H, 16GB"],
  ["razer-blade-16", "Razer Blade 16", "Razer", "Windows", 2999, "LAPTOP_WINDOWS", "RTX 4080, 240Hz OLED, Alyuminiy"],
  ["surface-laptop-7", "Microsoft Surface Laptop 7", "Microsoft", "Windows", 1199, "LAPTOP_WINDOWS", "Snapdragon X Elite, 16GB RAM"],
  ["huawei-matebook-x-pro", "Huawei MateBook X Pro", "Huawei", "Windows", 1599, "LAPTOP_WINDOWS", "980g yengil, OLED, Core Ultra 7"],
].map(([slug, name, brand, os, basePrice, category, desc]) => ({
  slug: slug as string,
  name: name as string,
  brand: brand as string,
  category: category as Category,
  os: os as string,
  basePrice: basePrice as number,
  description: `${name} — ${desc}.`,
  specs: { OS: os as string, Konfiguratsiya: desc as string },
  image: "/images/laptop.png",
}));

const WATCHES: SeedItem[] = [
  ["apple-watch-ultra-2", "Apple Watch Ultra 2", "Apple", "watchOS", 799, "49mm Titan, 72 soat batareya"],
  ["apple-watch-series-10-46", "Apple Watch Series 10 (46mm)", "Apple", "watchOS", 429, "Eng yupqa OLED ekran, EKG"],
  ["apple-watch-series-10-42", "Apple Watch Series 10 (42mm)", "Apple", "watchOS", 399, "GPS, Yurak urishi, EKG"],
  ["apple-watch-se-2", "Apple Watch SE (2nd Gen)", "Apple", "watchOS", 249, "40mm, GPS, Suv o‘tkazmas"],
  ["galaxy-watch-ultra", "Samsung Galaxy Watch Ultra", "Samsung", "WearOS", 649, "47mm Titan, 100 soat, GPS"],
  ["galaxy-watch-7-44", "Samsung Galaxy Watch 7 (44mm)", "Samsung", "WearOS", 329, "Exynos W1000, BioActive sensor"],
  ["galaxy-watch-7-40", "Samsung Galaxy Watch 7 (40mm)", "Samsung", "WearOS", 299, "Dual-frequency GPS, AI"],
  ["galaxy-watch-6-classic", "Samsung Galaxy Watch 6 Classic", "Samsung", "WearOS", 349, "Aylanuvchi bezel, 47mm"],
  ["garmin-fenix-8", "Garmin Fenix 8 AMOLED", "Garmin", "Garmin OS", 999, "47mm, 16 kun batareya, Titan"],
  ["garmin-epix-pro-gen2", "Garmin Epix Pro Gen 2", "Garmin", "Garmin OS", 899, "AMOLED, Sport GPS, Chiroq"],
  ["garmin-forerunner-965", "Garmin Forerunner 965", "Garmin", "Garmin OS", 599, "Yuguruvchilar uchun, 23 kun"],
  ["garmin-venu-3", "Garmin Venu 3", "Garmin", "Garmin OS", 449, "14 kun batareya, AMOLED"],
  ["garmin-instinct-2x", "Garmin Instinct 2X Solar", "Garmin", "Garmin OS", 449, "Quyoshdan quvvatlanadi"],
  ["pixel-watch-3-45", "Google Pixel Watch 3 (45mm)", "Google", "WearOS", 399, "Fitbit sport, 2000 nits"],
  ["pixel-watch-3-41", "Google Pixel Watch 3 (41mm)", "Google", "WearOS", 349, "Ixcham OLED, Fitbit"],
  ["huawei-watch-ultimate", "Huawei Watch Ultimate", "Huawei", "HarmonyOS", 749, "100m sho‘ng‘ish, Zirkon korpus"],
  ["huawei-watch-gt-5-pro", "Huawei Watch GT 5 Pro", "Huawei", "HarmonyOS", 399, "Titan, 14 kun batareya"],
  ["huawei-watch-gt-5", "Huawei Watch GT 5", "Huawei", "HarmonyOS", 249, "14 kun, AMOLED, GPS"],
  ["huawei-watch-fit-3", "Huawei Watch Fit 3", "Huawei", "HarmonyOS", 149, "10 kun, Yengil korpus"],
  ["xiaomi-watch-s4", "Xiaomi Watch S4", "Xiaomi", "HyperOS", 169, "15 kun, Almashadigan bezel"],
  ["xiaomi-watch-2-pro", "Xiaomi Watch 2 Pro", "Xiaomi", "WearOS", 229, "Snapdragon W5+ Gen 1"],
  ["redmi-watch-5-active", "Redmi Watch 5 Active", "Xiaomi", "HyperOS", 49, "18 kun batareya, 2\" ekran"],
  ["amazfit-t-rex-3", "Amazfit T-Rex 3", "Amazfit", "Zepp OS", 279, "27 kun, Ekstremal himoya"],
  ["amazfit-balance", "Amazfit Balance", "Amazfit", "Zepp OS", 199, "14 kun, NFC, AI trener"],
  ["amazfit-active-2", "Amazfit Active 2", "Amazfit", "Zepp OS", 99, "10 kun, AMOLED"],
  ["oneplus-watch-2", "OnePlus Watch 2", "OnePlus", "WearOS", 299, "100 soat, Dual chip"],
  ["coros-pace-3", "COROS Pace 3", "COROS", "COROS OS", 229, "30g, 38 soat GPS"],
  ["suunto-race-s", "Suunto Race S", "Suunto", "Suunto OS", 349, "AMOLED, Sport xarita"],
  ["withings-scanwatch-2", "Withings ScanWatch 2", "Withings", "Hybrid OS", 349, "30 kun, Klassik soat"],
  ["polar-vantage-m3", "Polar Vantage M3", "Polar", "Polar OS", 399, "AMOLED, Sport tahlil"],
].map(([slug, name, brand, os, basePrice, desc]) => ({
  slug: slug as string,
  name: name as string,
  brand: brand as string,
  category: "SMARTWATCH" as Category,
  os: os as string,
  basePrice: basePrice as number,
  description: `${name} — ${desc}.`,
  specs: { Tizim: os as string, Xususiyat: desc as string },
  image: "/images/watch.png",
}));

const EARBUDS: SeedItem[] = [
  ["airpods-pro-2-usbc", "Apple AirPods Pro 2 (USB-C)", "Apple", "iOS", 249, "ANC, H2 chip, Spatial Audio"],
  ["airpods-4-anc", "Apple AirPods 4 (ANC)", "Apple", "iOS", 179, "Shovqin kamaytirish, H2 chip"],
  ["airpods-4", "Apple AirPods 4", "Apple", "iOS", 129, "Ochiq dizayn, Spatial Audio"],
  ["airpods-max-usbc", "Apple AirPods Max (USB-C)", "Apple", "iOS", 549, "Premium katta naushnik, ANC"],
  ["galaxy-buds-3-pro", "Samsung Galaxy Buds 3 Pro", "Samsung", "Android", 249, "Hi-Fi 24-bit, AI ANC"],
  ["galaxy-buds-3", "Samsung Galaxy Buds 3", "Samsung", "Android", 179, "Ochiq dizayn, 360 Audio"],
  ["galaxy-buds-fe", "Samsung Galaxy Buds FE", "Samsung", "Android", 79, "ANC, 30 soat batareya"],
  ["sony-wf-1000xm5", "Sony WF-1000XM5", "Sony", "Universal", 299, "Eng kuchli ANC, LDAC"],
  ["sony-wh-1000xm5", "Sony WH-1000XM5", "Sony", "Universal", 349, "Flagman katta ANC naushnik"],
  ["sony-linkbuds-fit", "Sony LinkBuds Fit", "Sony", "Universal", 199, "Sport uchun qulay, ANC"],
  ["bose-qc-ultra-earbuds", "Bose QuietComfort Ultra Earbuds", "Bose", "Universal", 299, "Immersive Audio, Top ANC"],
  ["bose-qc-ultra-headphones", "Bose QuietComfort Ultra", "Bose", "Universal", 429, "Premium katta ANC"],
  ["sennheiser-momentum-tw-4", "Sennheiser Momentum TW 4", "Sennheiser", "Universal", 299, "Audiofil ovoz, aptX Lossless"],
  ["sennheiser-accentum-tw", "Sennheiser Accentum TW", "Sennheiser", "Universal", 179, "28 soat, Hybrid ANC"],
  ["jbl-tour-pro-3", "JBL Tour Pro 3", "JBL", "Universal", 299, "Ekranli keys, Hi-Res"],
  ["jbl-live-beam-3", "JBL Live Beam 3", "JBL", "Universal", 199, "Ekranli keys, 48 soat"],
  ["jbl-tune-beam", "JBL Tune Beam", "JBL", "Universal", 79, "Pure Bass, 48 soat"],
  ["beats-studio-buds-plus", "Beats Studio Buds+", "Beats", "Universal", 169, "Shaffof korpus, ANC"],
  ["beats-fit-pro", "Beats Fit Pro", "Beats", "Universal", 199, "Sport quloqchin, H1 chip"],
  ["nothing-ear-2024", "Nothing Ear (2024)", "Nothing", "Universal", 149, "Shaffof dizayn, LHDC 5.0"],
  ["nothing-ear-a", "Nothing Ear (a)", "Nothing", "Universal", 99, "45dB ANC, 42 soat"],
  ["huawei-freebuds-pro-4", "Huawei FreeBuds Pro 4", "Huawei", "Universal", 199, "Lossless ovoz, Kuchli ANC"],
  ["huawei-freeclip", "Huawei FreeClip", "Huawei", "Universal", 189, "Ochiq klips dizayn, 36 soat"],
  ["xiaomi-buds-5", "Xiaomi Buds 5", "Xiaomi", "Universal", 99, "Harman ovoz, aptX Lossless"],
  ["redmi-buds-6-pro", "Redmi Buds 6 Pro", "Xiaomi", "Universal", 69, "55dB ANC, 36 soat"],
  ["oneplus-buds-pro-3", "OnePlus Buds Pro 3", "OnePlus", "Universal", 179, "Dynaudio sozlash, ANC"],
  ["pixel-buds-pro-2", "Google Pixel Buds Pro 2", "Google", "Android", 229, "Tensor A1, Gemini AI"],
  ["anker-soundcore-liberty-4-nc", "Soundcore Liberty 4 NC", "Anker", "Universal", 79, "50 soat, 98.5% ANC"],
  ["marshal-motif-ii-anc", "Marshall Motif II ANC", "Marshall", "Universal", 199, "Rock dizayn, 30 soat"],
  ["technics-eah-az80", "Technics EAH-AZ80", "Technics", "Universal", 279, "3 ta qurilmaga bir vaqtda"],
].map(([slug, name, brand, os, basePrice, desc]) => ({
  slug: slug as string,
  name: name as string,
  brand: brand as string,
  category: "EARBUDS" as Category,
  os: os as string,
  basePrice: basePrice as number,
  description: `${name} — ${desc}.`,
  specs: { Moslik: os as string, Xususiyat: desc as string },
  image: "/images/earbuds.png",
}));

async function main() {
  const all = [...SMARTPHONES, ...LAPTOPS, ...WATCHES, ...EARBUDS];
  console.log(`Yuklanmoqda: ${all.length} ta mahsulot...`);

  for (const item of all) {
    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        slug: item.slug,
        name: item.name,
        brand: item.brand,
        category: item.category,
        os: item.os,
        basePrice: item.basePrice,
        description: item.description,
        model3dUrl: "/models/default.glb",
        fallbackImage: item.image,
        specs: item.specs,
        featured: item.basePrice >= 999,
        variants: {
          create: [
            { colorName: "Obsidian Black", colorHex: "#1c1f26", stock: 12 },
            { colorName: "Electric Blue", colorHex: "#2563eb", stock: 8 },
            { colorName: "Natural Titanium", colorHex: "#9ca3af", stock: 10 },
          ],
        },
      },
    });
  }

  console.log("✅ 120 ta real mahsulot muvaffaqiyatli yuklandi!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());