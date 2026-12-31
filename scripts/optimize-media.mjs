import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const rootDir = path.resolve(process.cwd(), "..");
const picsDir = path.join(rootDir, "GOVINDA PICS");
const outDir = path.join(process.cwd(), "public", "media");

fs.mkdirSync(outDir, { recursive: true });

// Tightly trim whitespace around logo emblem with zero extra padding
const logoTrimmed = await sharp(path.join(rootDir, "FINAL LOGO PNG.png"))
  .trim({ threshold: 20 })
  .toBuffer();

await sharp(logoTrimmed)
  .resize(484, 484, { fit: "contain", background: "#ffffff" })
  .extend({ top: 14, bottom: 14, left: 14, right: 14, background: "#ffffff" })
  .webp({ quality: 94 })
  .toFile(path.join(outDir, "govinda-logo.webp"));
console.log("Generated tightly cropped govinda-logo.webp");

await sharp(logoTrimmed)
  .resize(242, 242, { fit: "contain", background: "#ffffff" })
  .extend({ top: 7, bottom: 7, left: 7, right: 7, background: "#ffffff" })
  .png({ compressionLevel: 9 })
  .toFile(path.join(process.cwd(), "public", "icon.png"));
console.log("Generated tightly cropped icon.png");

// 41 strictly unique image mappings — zero duplicates across homepage sections
const imageJobs = [
  // Hero (3 landscape)
  { src: "WhatsApp Image 2026-09-03 at 12.17.26 PM.jpeg", dest: "hero-1-heavy-tanker.webp", width: 1600, q: 84 },
  { src: "IMG_4728.JPG", dest: "hero-2-eicher-tanker.webp", width: 1600, q: 84 },
  { src: "WhatsApp Image 2026-09-03 at 12.17.59 PM (1).jpeg", dest: "hero-3-compact-tanker.webp", width: 1600, q: 84 },

  // About collage (3 unique: tall portrait left + 2 right)
  { src: "IMG_4748.PNG", dest: "about-1-eicher-portrait.webp", width: 1200, q: 85 },
  { src: "WhatsApp Image 2026-09-03 at 12.18.02 PM.jpeg", dest: "about-2-ppe-crew.webp", width: 1200, q: 85 },
  { src: "363cafbb-5d0a-42e2-8b3f-0d8548dc37c9.jpg", dest: "about-3-site-safety.webp", width: 1200, q: 83 },

  // Services Bento feature card
  { src: "IMG_4761.PNG", dest: "services-feature-villa.webp", width: 1200, q: 84 },

  // 12 Unique Service Area Photos
  { src: "IMG_4760.PNG", dest: "area-kokapet.webp", width: 1100, q: 82 },
  { src: "IMG_4746.PNG", dest: "area-narsingi.webp", width: 1100, q: 82 },
  { src: "IMG_4786.PNG", dest: "area-gachibowli.webp", width: 1100, q: 82 },
  { src: "IMG_4765.PNG", dest: "area-madhapur.webp", width: 1100, q: 82 },
  { src: "IMG_4797.PNG", dest: "area-kondapur.webp", width: 1100, q: 82 },
  { src: "IMG_4752.PNG", dest: "area-kukatpally.webp", width: 1100, q: 82 },
  { src: "IMG_4769.PNG", dest: "area-miyapur.webp", width: 1100, q: 82 },
  { src: "IMG_4795.PNG", dest: "area-lingampally.webp", width: 1100, q: 82 },
  { src: "IMG_4754.PNG", dest: "area-secunderabad.webp", width: 1100, q: 82 },
  { src: "IMG_4743.PNG", dest: "area-lb-nagar.webp", width: 1100, q: 82 },
  { src: "IMG_4747.PNG", dest: "area-uppal.webp", width: 1100, q: 82 },
  { src: "IMG_4780.PNG", dest: "area-telangana.webp", width: 1100, q: 82 },

  // 6 Unique Fleet & Equipment Photos
  { src: "IMG_4757.PNG", dest: "fleet-1-heavy.webp", width: 1100, q: 82 },
  { src: "IMG_4793.PNG", dest: "fleet-2-compact.webp", width: 1100, q: 82 },
  { src: "IMG_4758.PNG", dest: "fleet-3-jetter.webp", width: 1100, q: 82 },
  { src: "2fd07c1b-228e-486b-8f37-60b969496cd4.jpg", dest: "fleet-4-winch.webp", width: 1100, q: 82 },
  { src: "IMG_4784.PNG", dest: "fleet-5-longreach.webp", width: 1100, q: 82 },
  { src: "IMG_4796.PNG", dest: "fleet-6-ppecrew.webp", width: 1100, q: 82 },

  // 5 Unique Process Step Photos
  { src: "IMG_4778.PNG", dest: "process-1-call.webp", width: 1000, q: 82 },
  { src: "IMG_4766.PNG", dest: "process-2-dispatch.webp", width: 1000, q: 82 },
  { src: "IMG_4739.JPG", dest: "process-3-pumping.webp", width: 1000, q: 82 },
  { src: "IMG_4768.PNG", dest: "process-4-wash.webp", width: 1000, q: 82 },
  { src: "IMG_4736.JPG", dest: "process-5-disposal.webp", width: 1000, q: 82 },

  // 3 Unique Trust Stacked Card Photos
  { src: "IMG_4750.PNG", dest: "trust-1-ppe.webp", width: 1100, q: 82 },
  { src: "IMG_4782.PNG", dest: "trust-2-247.webp", width: 1100, q: 82 },
  { src: "IMG_4776.PNG", dest: "trust-3-stp.webp", width: 1100, q: 82 },

  // 5 Unique Testimonial Photos
  { src: "IMG_4744.PNG", dest: "testi-1-kokapet.webp", width: 950, q: 82 },
  { src: "IMG_4787.PNG", dest: "testi-2-campus.webp", width: 950, q: 82 },
  { src: "IMG_4755.PNG", dest: "testi-3-kphb.webp", width: 950, q: 82 },
  { src: "IMG_4770.PNG", dest: "testi-4-madhapur.webp", width: 950, q: 82 },
  { src: "IMG_4756.PNG", dest: "testi-5-secunderabad.webp", width: 950, q: 82 },

  // 3 Unique Guide Card Photos
  { src: "IMG_4777.PNG", dest: "guide-1-frequency.webp", width: 1000, q: 82 },
  { src: "IMG_4788.PNG", dest: "guide-2-signs.webp", width: 1000, q: 82 },
  { src: "IMG_4773.PNG", dest: "guide-3-mechanized.webp", width: 1000, q: 82 },

  // Final CTA Background (unique)
  { src: "IMG_4785.PNG", dest: "cta-banner-tanker.webp", width: 1500, q: 82 },
];

for (const job of imageJobs) {
  const srcPath = path.join(picsDir, job.src);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source file: ${srcPath}`);
  }
  await sharp(srcPath)
    .rotate()
    .resize({ width: job.width, withoutEnlargement: true })
    .webp({ quality: job.q })
    .toFile(path.join(outDir, job.dest));
  console.log(`Generated ${job.dest}`);
}

// Generate 1200x630 OpenGraph social preview image
await sharp(path.join(picsDir, "WhatsApp Image 2026-09-03 at 12.17.26 PM.jpeg"))
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "center" })
  .jpeg({ quality: 84 })
  .toFile(path.join(process.cwd(), "public", "og-image.jpg"));
console.log("Generated og-image.jpg");

// Copy video assets
fs.copyFileSync(
  path.join(rootDir, "TANKER WORKING VIDEO WITH BGM.mp4"),
  path.join(outDir, "tanker-working-bgm.mp4")
);
console.log("Copied tanker-working-bgm.mp4");

const reelsSrcDir = path.join(rootDir, "short videos");
const reelsOutDir = path.join(outDir, "reels");
fs.mkdirSync(reelsOutDir, { recursive: true });
for (let i = 1; i <= 7; i++) {
  const name = `vid${i}.mp4`;
  const srcFile = path.join(reelsSrcDir, name);
  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, path.join(reelsOutDir, name));
    console.log(`Copied reels/${name}`);
  }
}
