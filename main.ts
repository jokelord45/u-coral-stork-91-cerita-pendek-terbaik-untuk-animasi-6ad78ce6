// Cerita Pendek Terbaik untuk Animasi AI — make.fun entry
// Writes one original Indonesian short story (<= 1000 characters) to /output/entry.txt.
// Node 22 stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

// REVISED: the lighthouse is her late father's, so the light is grief as well as duty;
// the ending now lands visibly — a ship actually arrives at dawn, and the note comes
// from a sailor's hand, not from nowhere. Tighter sentences, same arc, same scenes.
const STORY =
  "Di ujung desa, Nara menjaga mercusuar peninggalan ayahnya. Setiap malam ia menyalakan lampunya untuk kapal-kapal yang tak pernah datang. Suatu malam, badai memadamkan api. Dalam gelap, Nara melihat ratusan kunang-kunang berkumpul di menara — cahaya kecil yang ia kira telah pergi bersama ayahnya. Ia membuka jendela, dan kunang-kunang itu naik, membentuk mercusuar cahaya di langit. Kapal-kapal di kejauhan berbelok mengikuti mereka. Saat fajar, sebuah kapal merapat, dan seorang pelaut tua menyerahkan secarik kertas: 'Terima kasih sudah menjaga cahaya.' Sejak malam itu, Nara tak pernah lagi menyalakan lampu sendirian.";

if ([...STORY].length > 1000) {
  throw new Error(`Story is ${[...STORY].length} characters, over the 1000 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(`Wrote ${[...STORY].length}-char story to /output/entry.txt`);
