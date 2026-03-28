const RANDOM_TOPICS = [
  "A little cat goes to the market and buys fish for dinner",
  "A dragon who lost his scales and asks animals for help",
  "A little frog learning to jump for the first time",
  "Two children share an umbrella in the rain",
  "A bear cub who loves eating honey finds a beehive",
  "A baby bird learning to fly out of the nest",
  "A puppy who makes friends with a duck at the pond",
  "A child helps grandpa water the garden vegetables",
  "A magic paintbrush that brings drawings to life",
  "A little turtle who races a rabbit and wins",
  "A child gets lost in a market and finds their mom",
  "A caterpillar who becomes a beautiful butterfly",
  "A baby elephant learning to use its trunk",
  "Children building a sandcastle at the beach",
  "A little star that falls from the sky and wants to go home",
  "A fox and a rabbit share food in the forest",
  "A child plants seeds and watches them grow",
  "A family of ducks crossing a busy road",
  "A firefly lighting up the night for lost travellers",
  "A panda who learns to paint bamboo pictures",
  "Snow falls for the first time and children play outside",
  "A monkey who helps clean up the forest",
];

const SYSTEM_PROMPT = `You are a Chinese language teaching assistant generating stories for children aged 6-10 in Taiwan.

Generate a story following these STRICT rules:
1. Use ONLY Traditional Chinese characters (Taiwan standard). Never use simplified characters.
   Examples: 個(not个), 說(not说), 從(not从), 看見(not看见), 開(not开), 裡(not里), 邂(not边), 隻(not只), 國(not国), 時(not时), 來(not来), 這(not这), 還(not还), 對(not对), 為(not为)
2. 5-8 sentences, simple vocabulary appropriate for ages 6-10
3. Each sentence must have a full English translation
4. Each character must have: ch (Traditional char), py (Pinyin with tone marks: ā á ǎ à), zy (Zhuyin/Bopomofo), en (short English gloss, empty for particles/punctuation)
5. Punctuation (，。！？「」：) gets empty strings for py, zy, en
6. Use 「」 for quotation marks (Unicode \\u300C \\u300D), NOT smart quotes
7. Generate exactly 6 quiz questions. Each: ch (character from story), correct: {py, zy}, optionsPy (4 strings, correct first), optionsZy (4 strings, correct first)
8. NEVER use smart curly quotes in the JSON output

Respond with ONLY valid JSON, no markdown, no backticks, no explanation:
{
  "title": "Traditional Chinese title",
  "titleEn": "English title",
  "titlePinyin": "Pinyin with spaces between syllables",
  "titleZhuyin": "Zhuyin with spaces",
  "level": "Beginner",
  "sentences": [
    {
      "en": "Full English sentence translation",
      "chars": [
        { "ch": "小", "py": "xiǎo", "zy": "ㄒㄧㄠˇ", "en": "small" },
        { "ch": "。", "py": "", "zy": "", "en": "" }
      ]
    }
  ],
  "quiz": [
    {
      "ch": "小",
      "correct": { "py": "xiǎo", "zy": "ㄒㄧㄠˇ" },
      "optionsPy": ["xiǎo", "dà", "zhōng", "shǎo"],
      "optionsZy": ["ㄒㄧㄠˇ", "ㄉㄚˋ", "ㄓㄨㄣ", "ㄕㄠˇ"]
    }
  ]
}`;

export async function generateStory(topic) {
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error(
      'No Google API key found. Add VITE_GOOGLE_API_KEY=your-key to a .env.local file.'
    );
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [
        {
          role: 'user',
          parts: [{ text: `Generate a children's Chinese story about: ${topic}` }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error('Empty response from Gemini API. Please try again.');

  const clean = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '');

  let story;
  try {
    story = JSON.parse(clean);
  } catch {
    throw new Error('Failed to parse story JSON from API response. Try again.');
  }

  story.id = Date.now();
  return story;
}

export function getRandomTopic() {
  return RANDOM_TOPICS[Math.floor(Math.random() * RANDOM_TOPICS.length)];
}
