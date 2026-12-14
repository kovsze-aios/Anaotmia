/**
 * SportNotes — Matura 90%+ Discord Server Bootstrap Script (Zero Dependencies)
 *
 * Idempotently provisions all categories, text channels, welcome/rules post,
 * and initial webinar announcement on an existing Discord server using Node 20+
 * native `fetch` and Discord REST API v10.
 *
 * Prerequisites:
 *   1. Node.js 20+ (native global `fetch`)
 *   2. Create a Discord Application & Bot at https://discord.com/developers/applications
 *   3. Invite the bot to your server with permissions:
 *        - Manage Channels (0x10)
 *        - View Channels (0x400)
 *        - Send Messages (0x800)
 *        - Read Message History (0x10000)
 *        - Embed Links (0x4000)
 *   4. NEVER commit DISCORD_BOT_TOKEN or DISCORD_GUILD_ID into git.
 *
 * Usage (PowerShell):
 *   $env:DISCORD_BOT_TOKEN="your_bot_token_here"
 *   $env:DISCORD_GUILD_ID="your_server_guild_id_here"
 *   node scripts/setup_discord.mjs
 *
 * Usage (bash/zsh):
 *   DISCORD_BOT_TOKEN="..." DISCORD_GUILD_ID="..." node scripts/setup_discord.mjs
 */

const DISCORD_API_BASE = "https://discord.com/api/v10";
const CHANNEL_TYPE_TEXT = 0;
const CHANNEL_TYPE_CATEGORY = 4;

const SERVER_BLUEPRINT = [
  {
    categoryName: "START",
    channels: [
      {
        name: "powitanie-i-zasady",
        topic:
          "Zasady społeczności SportNotes — Matura 90%+ oraz szybki start z darmowymi arkuszami CKE 1:1 i Modułem 1.",
      },
      {
        name: "ogloszenia-i-webinary",
        topic:
          "Harmonogram live'ów maturalnych z Biologii PR i Chemii PR, nowości na platformie i terminy sesji Q&A.",
      },
    ],
  },
  {
    categoryName: "MATURA BIOLOGIA PR",
    channels: [
      {
        name: "bio-pytania-i-arkusze",
        topic:
          "Pytania do 40 lekcji Biologii PR oraz analiza zadań z 20 arkuszy CKE 1:1.",
      },
      {
        name: "bio-pulapki-cke",
        topic:
          "Typowe błędy 0 pkt vs 1 pkt: czasowniki operacyjne, próby kontrolne, genetyka i fizjologia człowieka.",
      },
    ],
  },
  {
    categoryName: "MATURA CHEMIA PR",
    channels: [
      {
        name: "chem-zadania-obliczeniowe",
        topic:
          "Stechiometria, równanie Clapeyrona, pH, bufory, iloczyn rozpuszczalności Kso, tabele ICE i elektrochemia.",
      },
      {
        name: "chem-organiczna-i-nieorganiczna",
        topic:
          "Mechanizmy SR/AE/SE/SN, izomeria optyczna, ciągi przemian A → B → C → D i obserwacje probówkowe CKE.",
      },
    ],
  },
  {
    categoryName: "SPOŁECZNOŚĆ I MOTYWACJA",
    channels: [
      {
        name: "cel-lekarski-i-kierunki",
        topic:
          "Progi na kierunek lekarski, stomatologię, farmację, biotechnologię i AWF — strategia punktowa.",
      },
      {
        name: "strefa-nauki-pomodoro",
        topic:
          "Wspólne bloki nauki 50/10, codzienne deklaracje celów i odhaczanie przerobionych modułów.",
      },
      {
        name: "propozycje-materialow",
        topic:
          "Zgłoś temat wideo, brakujące zagadnienie z arkusza CKE lub propozycję nowego rozdziału SportNotes.",
      },
    ],
  },
];

const WELCOME_MARKER = "Witamy na serwerze SportNotes — Matura 90%+";
const WELCOME_MESSAGE = [
  `**${WELCOME_MARKER}!** 🩺🧪🌿`,
  "",
  "To miejsce dla maturzystów celujących w wynik **90%+ z Biologii PR i Chemii PR** oraz kandydatów na kierunki medyczne, farmację, biotechnologię i AWF.",
  "",
  "**Na start sprawdź darmowe zasoby na platformie:**",
  "• Pełny **Moduł 1** kursów Biologia PR i Chemia PR: <https://anaotmia.vercel.app/kursy>",
  "• **20 arkuszy CKE 1:1** (Formuła 2015 i 2023) z kluczem i linkami do podręcznika: <https://anaotmia.vercel.app/matura>",
  "• **Atlas Anatomiczny 3D** i darmowy podręcznik OER: <https://anaotmia.vercel.app/atlas>",
  "",
  "**Zasady kanałów:**",
  "1. Wrzucając pytanie do zadania CKE, napisz swój tok rozumowania — dzięki temu od razu znajdziemy brakujące ogniwo (*Przyczyna → Mechanizm → Skutek*).",
  "2. Oddzielamy **obserwacje** od **wniosków** oraz pilnujemy jednostek i zapisów jonowych.",
  "3. Szanujemy swój czas — zero spamu, konkretna wzajemna pomoc i kulturalna atmosfera.",
].join("\n");

const KICKOFF_MARKER = "Startujemy ze wspólnym przygotowaniem Matura 90%+";
const KICKOFF_MESSAGE = [
  `📣 **${KICKOFF_MARKER}!**`,
  "",
  "Co tydzień publikujemy tutaj plan wspólnej powtórki działów CKE oraz terminy krótkich sesji live / Q&A z najtrudniejszych zagadnień:",
  "• **Biologia PR:** metodologia badań (próby kontrolne), metabolizm, genetyka mendlowska i molekularna, fizjologia.",
  "• **Chemia PR:** bilans redoks, bufory i Kso, obliczenia pH/ICE, mechanizmy organiczne oraz wieloetapowe ciągi przemian.",
  "",
  "Napisz na `#cel-lekarski-i-kierunki`, na jaki kierunek zdajesz i jaki wynik z arkusza jest Twoim celem!",
].join("\n");

const botToken = process.env.DISCORD_BOT_TOKEN?.trim();
const guildId = process.env.DISCORD_GUILD_ID?.trim();

if (!botToken || !guildId) {
  console.error(
    [
      "Błąd konfiguracji: brak wymaganych zmiennych środowiskowych DISCORD_BOT_TOKEN oraz DISCORD_GUILD_ID.",
      "",
      "Ustaw je w terminalu (bez zapisywania do plików repozytorium):",
      '  $env:DISCORD_BOT_TOKEN="TWOJ_TOKEN_BOTA"',
      '  $env:DISCORD_GUILD_ID="TWOJE_GUILD_ID"',
      "  node scripts/setup_discord.mjs",
    ].join("\n"),
  );
  process.exit(1);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function discordRequest(method, endpoint, body, attempt = 0) {
  const url = `${DISCORD_API_BASE}${endpoint}`;
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bot ${botToken}`,
      "Content-Type": "application/json",
      "User-Agent": "SportNotesSetupBot (https://anaotmia.vercel.app, 1.0)",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 429 && attempt < 4) {
    const data = await res.json().catch(() => ({}));
    const retrySec = Number(data?.retry_after ?? 1.5);
    const waitMs = Math.ceil(retrySec * 1000) + 250;
    console.warn(`Rate limit Discord API — ponawiam za ${waitMs} ms...`);
    await sleep(waitMs);
    return discordRequest(method, endpoint, body, attempt + 1);
  }

  const rawText = await res.text();
  let parsed = null;
  try {
    parsed = rawText ? JSON.parse(rawText) : null;
  } catch {
    parsed = rawText;
  }

  if (!res.ok) {
    throw new Error(
      `Discord API ${method} ${endpoint} -> HTTP ${res.status}: ${
        typeof parsed === "string" ? parsed : JSON.stringify(parsed)
      }`,
    );
  }

  return parsed;
}

async function seedChannelMessage(channelId, channelName, marker, content) {
  const recent = await discordRequest(
    "GET",
    `/channels/${channelId}/messages?limit=15`,
  );
  const alreadyPosted =
    Array.isArray(recent) &&
    recent.some(
      (msg) => typeof msg?.content === "string" && msg.content.includes(marker),
    );

  if (alreadyPosted) {
    console.log(`  [SKIP] Wiadomość początkowa już istnieje w #${channelName}`);
    return;
  }

  await discordRequest("POST", `/channels/${channelId}/messages`, {
    content,
  });
  console.log(`  [POST] Wysłano wiadomość startową do #${channelName}`);
}

async function main() {
  const guild = await discordRequest("GET", `/guilds/${guildId}`);
  console.log(`Połączono z serwerem: "${guild.name}" (${guild.id})`);

  const existingChannels = await discordRequest(
    "GET",
    `/guilds/${guildId}/channels`,
  );

  const byCategoryName = new Map();
  const textByName = new Map();

  for (const ch of existingChannels) {
    if (ch.type === CHANNEL_TYPE_CATEGORY && typeof ch.name === "string") {
      byCategoryName.set(ch.name.trim().toUpperCase(), ch);
    }
    if (ch.type === CHANNEL_TYPE_TEXT && typeof ch.name === "string") {
      textByName.set(ch.name.trim().toLowerCase(), ch);
    }
  }

  const ensuredChannelIds = new Map();

  for (const group of SERVER_BLUEPRINT) {
    const catKey = group.categoryName.toUpperCase();
    let category = byCategoryName.get(catKey);
    if (!category) {
      category = await discordRequest("POST", `/guilds/${guildId}/channels`, {
        name: group.categoryName,
        type: CHANNEL_TYPE_CATEGORY,
      });
      byCategoryName.set(catKey, category);
      console.log(`[CREATE] Kategoria "${group.categoryName}" (${category.id})`);
    } else {
      console.log(`[SKIP] Kategoria "${group.categoryName}" już istnieje`);
    }

    for (const chSpec of group.channels) {
      const chKey = chSpec.name.toLowerCase();
      let channel = textByName.get(chKey);
      if (!channel) {
        channel = await discordRequest("POST", `/guilds/${guildId}/channels`, {
          name: chSpec.name,
          type: CHANNEL_TYPE_TEXT,
          parent_id: category.id,
          topic: chSpec.topic,
        });
        textByName.set(chKey, channel);
        console.log(`  [CREATE] Kanał #${chSpec.name} (${channel.id})`);
      } else {
        console.log(`  [SKIP] Kanał #${chSpec.name} już istnieje (${channel.id})`);
      }
      ensuredChannelIds.set(chKey, channel.id);
    }
  }

  const welcomeId = ensuredChannelIds.get("powitanie-i-zasady");
  if (welcomeId) {
    await seedChannelMessage(
      welcomeId,
      "powitanie-i-zasady",
      WELCOME_MARKER,
      WELCOME_MESSAGE,
    );
  }

  const announcementsId = ensuredChannelIds.get("ogloszenia-i-webinary");
  if (announcementsId) {
    await seedChannelMessage(
      announcementsId,
      "ogloszenia-i-webinary",
      KICKOFF_MARKER,
      KICKOFF_MESSAGE,
    );
  }

  console.log("\nGotowe! Struktura serwera SportNotes — Matura 90%+ została zsynchronizowana.");
}

main().catch((err) => {
  console.error("Błąd podczas konfiguracji serwera Discord:", err.message || err);
  process.exit(1);
});
