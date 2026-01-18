import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import n4Words from "../data/n4-words.json";
import n5Words from "../data/n5-words.json";

const prisma = new PrismaClient();
const words = [...n5Words, ...n4Words];

type SimpleWord = {
    id: string;
    tag: "n5" | "n4" | "n3" | "n2" | "n1" | "phrase";
    kana: string;
    romaji: string;
    translation: string;
    picture: string;
}

// polite forms for verbs from the 200 list
const politeMap: Record<string, { politeKana: string; politeRomaji: string }> = {
  w0064: { politeKana: "たべます", politeRomaji: "tabemasu" },
  w0065: { politeKana: "のみます", politeRomaji: "nomimasu" },
  w0066: { politeKana: "みます", politeRomaji: "mimasu" },
  w0067: { politeKana: "ききます", politeRomaji: "kikimasu" },
  w0068: { politeKana: "はなします", politeRomaji: "hanashimasu" },
  w0069: { politeKana: "よみます", politeRomaji: "yomimasu" },
  w0070: { politeKana: "かきます", politeRomaji: "kakimasu" },
  w0071: { politeKana: "いきます", politeRomaji: "ikimasu" },
  w0072: { politeKana: "きます", politeRomaji: "kimasu" },
  w0073: { politeKana: "かえります", politeRomaji: "kaerimasu" },
  w0074: { politeKana: "します", politeRomaji: "shimasu" },
  w0075: { politeKana: "あります", politeRomaji: "arimasu" },
  w0076: { politeKana: "います", politeRomaji: "imasu" },
  w0077: { politeKana: "ねます", politeRomaji: "nemasu" },
  w0078: { politeKana: "おきます", politeRomaji: "okimasu" },
  w0079: { politeKana: "はたらきます", politeRomaji: "hatarakimasu" },
  w0080: { politeKana: "やすみます", politeRomaji: "yasumimasu" },

  w0134: { politeKana: "あるきます", politeRomaji: "arukimasu" },
  w0135: { politeKana: "かいます", politeRomaji: "kaimasu" },
  w0136: { politeKana: "うります", politeRomaji: "urimasu" },
  w0137: { politeKana: "あけます", politeRomaji: "akemasu" },
  w0138: { politeKana: "あきます", politeRomaji: "akimasu" },
  w0139: { politeKana: "しめます", politeRomaji: "shimemasu" },
  w0140: { politeKana: "しまります", politeRomaji: "shimarimasu" },
  w0141: { politeKana: "はいります", politeRomaji: "hairimasu" },
  w0142: { politeKana: "でます", politeRomaji: "demasu" },
  w0143: { politeKana: "すわります", politeRomaji: "suwarimasu" },
  w0144: { politeKana: "たちます", politeRomaji: "tachimasu" },
  w0145: { politeKana: "あいます", politeRomaji: "aimasu" },
  w0146: { politeKana: "まちます", politeRomaji: "machimasu" },
  w0147: { politeKana: "およぎます", politeRomaji: "oyogimasu" },
  w0148: { politeKana: "あそびます", politeRomaji: "asobimasu" },
  w0149: { politeKana: "べんきょうします", politeRomaji: "benkyou shimasu" },

  w0195: { politeKana: "わかります", politeRomaji: "wakarimasu" },
  w0196: { politeKana: "しります", politeRomaji: "shirimasu" },
  w0197: { politeKana: "おもいます", politeRomaji: "omoimasu" },
  w0199: { politeKana: "できます", politeRomaji: "dekimasu" }
};

function guessType(w: SimpleWord): string {
  if (politeMap[w.id]) return "verb";
  if (w.kana.endsWith("い") && w.kana !== "きらい") return "i-adj";
  if (["すき", "きらい", "げんき", "ひま", "じょうず", "へた", "だいじょうぶ"].includes(w.kana)) return "na-adj";
  if (["はじめまして", "よろしく", "こんにちは", "こんばんは", "すみません", "おねがいします"].includes(w.kana)) return "phrase";
  return "noun";
}

async function main() {
  const data = (words as SimpleWord[]).map((w) => {
    const polite = politeMap[w.id];
    return {
      id: w.id,
      jlpt: w.tag,
      type: guessType(w),
      kana: w.kana,
      romaji: w.romaji,
      translation: w.translation,
      picture: w.picture || null,
      politeKana: polite?.politeKana ?? null,
      politeRomaji: polite?.politeRomaji ?? null
    };
  });

  await prisma.nipponCard.deleteMany();
  await prisma.nipponCard.createMany({ data });
  console.log(`Seeded ${data.length} nipponCard records`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
