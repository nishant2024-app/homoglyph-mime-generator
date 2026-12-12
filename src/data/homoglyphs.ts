export type HomoglyphScript =
  | "Cyrillic"
  | "Greek"
  | "Cherokee"
  | "Coptic"
  | "Lisu"
  | "Canadian Syllabics"
  | "Armenian"
  | "Latin Extended"
  | "Letterlike"
  | "Math";

export interface HomoglyphEntry {
  char: string;
  name: string;
  script: HomoglyphScript;
  codePoint: string;
}

export type HomoglyphMap = Record<string, HomoglyphEntry[]>;

export const HOMOGLYPHS: HomoglyphMap = {
  // Uppercase A–Z
  A: [
    { char: "А", name: "Cyrillic Capital Letter A", script: "Cyrillic", codePoint: "U+0410" },
    { char: "Α", name: "Greek Capital Letter Alpha", script: "Greek", codePoint: "U+0391" },
    { char: "Ꭺ", name: "Cherokee Letter Go", script: "Cherokee", codePoint: "U+13AA" },
    { char: "ꓮ", name: "Lisu Letter A", script: "Lisu", codePoint: "U+A4EE" },
  ],
  B: [
    { char: "В", name: "Cyrillic Capital Letter Ve", script: "Cyrillic", codePoint: "U+0412" },
    { char: "Β", name: "Greek Capital Letter Beta", script: "Greek", codePoint: "U+0392" },
    { char: "Ᏼ", name: "Cherokee Letter Yv", script: "Cherokee", codePoint: "U+13F4" },
    { char: "ꓐ", name: "Lisu Letter Ba", script: "Lisu", codePoint: "U+A4D0" },
    { char: "ᗷ", name: "Canadian Syllabics Carrier Khe", script: "Canadian Syllabics", codePoint: "U+15F7" },
  ],
  C: [
    { char: "С", name: "Cyrillic Capital Letter Es", script: "Cyrillic", codePoint: "U+0421" },
    { char: "Ϲ", name: "Greek Capital Lunate Sigma Symbol", script: "Greek", codePoint: "U+03F9" },
    { char: "Ꮯ", name: "Cherokee Letter Tli", script: "Cherokee", codePoint: "U+13DF" },
    { char: "ꓚ", name: "Lisu Letter Ca", script: "Lisu", codePoint: "U+A4DA" },
    { char: "Ⲥ", name: "Coptic Capital Letter Sima", script: "Coptic", codePoint: "U+2CA4" },
    { char: "ᑕ", name: "Canadian Syllabics Ta", script: "Canadian Syllabics", codePoint: "U+1455" },
  ],
  D: [
    { char: "Ꭰ", name: "Cherokee Letter A", script: "Cherokee", codePoint: "U+13A0" },
    { char: "ꓓ", name: "Lisu Letter Da", script: "Lisu", codePoint: "U+A4D3" },
    { char: "ᗪ", name: "Canadian Syllabics Carrier Pe", script: "Canadian Syllabics", codePoint: "U+15EA" },
    { char: "ᗞ", name: "Canadian Syllabics Carrier The", script: "Canadian Syllabics", codePoint: "U+15DE" },
  ],
  E: [
    { char: "Е", name: "Cyrillic Capital Letter Ie", script: "Cyrillic", codePoint: "U+0415" },
    { char: "Ε", name: "Greek Capital Letter Epsilon", script: "Greek", codePoint: "U+0395" },
    { char: "Ꭼ", name: "Cherokee Letter Gv", script: "Cherokee", codePoint: "U+13AC" },
    { char: "ꓰ", name: "Lisu Letter E", script: "Lisu", codePoint: "U+A4F0" },
  ],
  F: [
    { char: "Ϝ", name: "Greek Letter Digamma", script: "Greek", codePoint: "U+03DC" },
    { char: "ꓝ", name: "Lisu Letter Tsa", script: "Lisu", codePoint: "U+A4DD" },
    { char: "ᖴ", name: "Canadian Syllabics Blackfoot We", script: "Canadian Syllabics", codePoint: "U+15B4" },
  ],
  G: [
    { char: "Ԍ", name: "Cyrillic Capital Letter Komi Sje", script: "Cyrillic", codePoint: "U+050C" },
    { char: "Ꮐ", name: "Cherokee Letter Nah", script: "Cherokee", codePoint: "U+13C0" },
    { char: "ꓖ", name: "Lisu Letter Ga", script: "Lisu", codePoint: "U+A4D6" },
  ],
  H: [
    { char: "Н", name: "Cyrillic Capital Letter En", script: "Cyrillic", codePoint: "U+041D" },
    { char: "Η", name: "Greek Capital Letter Eta", script: "Greek", codePoint: "U+0397" },
    { char: "Ꮋ", name: "Cherokee Letter Mi", script: "Cherokee", codePoint: "U+13BB" },
    { char: "ꓧ", name: "Lisu Letter Xa", script: "Lisu", codePoint: "U+A4E7" },
    { char: "Ⲏ", name: "Coptic Capital Letter Hate", script: "Coptic", codePoint: "U+2C8E" },
    { char: "ᕼ", name: "Canadian Syllabics Nunavut H", script: "Canadian Syllabics", codePoint: "U+157C" },
  ],
  I: [
    { char: "І", name: "Cyrillic Capital Letter Byelorussian-Ukrainian I", script: "Cyrillic", codePoint: "U+0406" },
    { char: "Ι", name: "Greek Capital Letter Iota", script: "Greek", codePoint: "U+0399" },
    { char: "Ӏ", name: "Cyrillic Letter Palochka", script: "Cyrillic", codePoint: "U+04C0" },
    { char: "ꓲ", name: "Lisu Letter I", script: "Lisu", codePoint: "U+A4F2" },
    { char: "Ⲓ", name: "Coptic Capital Letter Iauda", script: "Coptic", codePoint: "U+2C92" },
  ],
  J: [
    { char: "Ј", name: "Cyrillic Capital Letter Je", script: "Cyrillic", codePoint: "U+0408" },
    { char: "Ꭻ", name: "Cherokee Letter Gu", script: "Cherokee", codePoint: "U+13AB" },
    { char: "ꓙ", name: "Lisu Letter Ja", script: "Lisu", codePoint: "U+A4D9" },
    { char: "ᒍ", name: "Canadian Syllabics Co", script: "Canadian Syllabics", codePoint: "U+148D" },
  ],
  K: [
    { char: "К", name: "Cyrillic Capital Letter Ka", script: "Cyrillic", codePoint: "U+041A" },
    { char: "Κ", name: "Greek Capital Letter Kappa", script: "Greek", codePoint: "U+039A" },
    { char: "Ꮶ", name: "Cherokee Letter Tso", script: "Cherokee", codePoint: "U+13E6" },
    { char: "ꓗ", name: "Lisu Letter Ka", script: "Lisu", codePoint: "U+A4D7" },
    { char: "Ⲕ", name: "Coptic Capital Letter Kapa", script: "Coptic", codePoint: "U+2C94" },
    { char: "K", name: "Kelvin Sign", script: "Letterlike", codePoint: "U+212A" },
  ],
  L: [
    { char: "Ꮮ", name: "Cherokee Letter Tle", script: "Cherokee", codePoint: "U+13DE" },
    { char: "ꓡ", name: "Lisu Letter La", script: "Lisu", codePoint: "U+A4E1" },
    { char: "ᒪ", name: "Canadian Syllabics Ma", script: "Canadian Syllabics", codePoint: "U+14AA" },
  ],
  M: [
    { char: "М", name: "Cyrillic Capital Letter Em", script: "Cyrillic", codePoint: "U+041C" },
    { char: "Μ", name: "Greek Capital Letter Mu", script: "Greek", codePoint: "U+039C" },
    { char: "Ꮇ", name: "Cherokee Letter Lu", script: "Cherokee", codePoint: "U+13B7" },
    { char: "ꓟ", name: "Lisu Letter Ma", script: "Lisu", codePoint: "U+A4DF" },
    { char: "Ⲙ", name: "Coptic Capital Letter Mi", script: "Coptic", codePoint: "U+2C98" },
  ],
  N: [
    { char: "Ν", name: "Greek Capital Letter Nu", script: "Greek", codePoint: "U+039D" },
    { char: "ꓠ", name: "Lisu Letter Na", script: "Lisu", codePoint: "U+A4E0" },
    { char: "Ⲛ", name: "Coptic Capital Letter Ni", script: "Coptic", codePoint: "U+2C9A" },
  ],
  O: [
    { char: "О", name: "Cyrillic Capital Letter O", script: "Cyrillic", codePoint: "U+041E" },
    { char: "Ο", name: "Greek Capital Letter Omicron", script: "Greek", codePoint: "U+039F" },
    { char: "Օ", name: "Armenian Capital Letter Oh", script: "Armenian", codePoint: "U+0555" },
    { char: "ꓳ", name: "Lisu Letter O", script: "Lisu", codePoint: "U+A4F3" },
    { char: "Ⲟ", name: "Coptic Capital Letter O", script: "Coptic", codePoint: "U+2C9E" },
  ],
  P: [
    { char: "Р", name: "Cyrillic Capital Letter Er", script: "Cyrillic", codePoint: "U+0420" },
    { char: "Ρ", name: "Greek Capital Letter Rho", script: "Greek", codePoint: "U+03A1" },
    { char: "Ꮲ", name: "Cherokee Letter Tlv", script: "Cherokee", codePoint: "U+13E2" },
    { char: "ꓑ", name: "Lisu Letter Pa", script: "Lisu", codePoint: "U+A4D1" },
    { char: "Ⲣ", name: "Coptic Capital Letter Ro", script: "Coptic", codePoint: "U+2CA2" },
  ],
  Q: [
    { char: "Ԛ", name: "Cyrillic Capital Letter Qa", script: "Cyrillic", codePoint: "U+051A" },
  ],
  R: [
    { char: "Ꭱ", name: "Cherokee Letter E", script: "Cherokee", codePoint: "U+13A1" },
    { char: "Ꮢ", name: "Cherokee Letter Sv", script: "Cherokee", codePoint: "U+13D2" },
    { char: "ꓣ", name: "Lisu Letter Zha", script: "Lisu", codePoint: "U+A4E3" },
    { char: "ᖇ", name: "Canadian Syllabics Tlhi", script: "Canadian Syllabics", codePoint: "U+1587" },
  ],
  S: [
    { char: "Ѕ", name: "Cyrillic Capital Letter Dze", script: "Cyrillic", codePoint: "U+0405" },
    { char: "Ꮪ", name: "Cherokee Letter Du", script: "Cherokee", codePoint: "U+13DA" },
    { char: "ꓢ", name: "Lisu Letter Sa", script: "Lisu", codePoint: "U+A4E2" },
  ],
  T: [
    { char: "Т", name: "Cyrillic Capital Letter Te", script: "Cyrillic", codePoint: "U+0422" },
    { char: "Τ", name: "Greek Capital Letter Tau", script: "Greek", codePoint: "U+03A4" },
    { char: "Ꭲ", name: "Cherokee Letter I", script: "Cherokee", codePoint: "U+13A2" },
    { char: "ꓔ", name: "Lisu Letter Ta", script: "Lisu", codePoint: "U+A4D4" },
    { char: "Ⲧ", name: "Coptic Capital Letter Tau", script: "Coptic", codePoint: "U+2CA6" },
  ],
  U: [
    { char: "Ս", name: "Armenian Capital Letter Seh", script: "Armenian", codePoint: "U+054D" },
    { char: "ᑌ", name: "Canadian Syllabics Te", script: "Canadian Syllabics", codePoint: "U+144C" },
    { char: "∪", name: "Union", script: "Math", codePoint: "U+222A" },
  ],
  V: [
    { char: "Ѵ", name: "Cyrillic Capital Letter Izhitsa", script: "Cyrillic", codePoint: "U+0474" },
    { char: "Ꮩ", name: "Cherokee Letter Do", script: "Cherokee", codePoint: "U+13D9" },
    { char: "ꓦ", name: "Lisu Letter Ha", script: "Lisu", codePoint: "U+A4E6" },
    { char: "ᐯ", name: "Canadian Syllabics Pe", script: "Canadian Syllabics", codePoint: "U+142F" },
    { char: "∨", name: "Logical Or", script: "Math", codePoint: "U+2228" },
  ],
  W: [
    { char: "Ԝ", name: "Cyrillic Capital Letter We", script: "Cyrillic", codePoint: "U+051C" },
    { char: "Ꮃ", name: "Cherokee Letter La", script: "Cherokee", codePoint: "U+13B3" },
    { char: "Ꮤ", name: "Cherokee Letter Ta", script: "Cherokee", codePoint: "U+13D4" },
    { char: "ꓪ", name: "Lisu Letter Wa", script: "Lisu", codePoint: "U+A4EA" },
  ],
  X: [
    { char: "Х", name: "Cyrillic Capital Letter Ha", script: "Cyrillic", codePoint: "U+0425" },
    { char: "Χ", name: "Greek Capital Letter Chi", script: "Greek", codePoint: "U+03A7" },
    { char: "ꓫ", name: "Lisu Letter Sha", script: "Lisu", codePoint: "U+A4EB" },
    { char: "Ⲭ", name: "Coptic Capital Letter Khi", script: "Coptic", codePoint: "U+2CAC" },
  ],
  Y: [
    { char: "Ү", name: "Cyrillic Capital Letter Straight U", script: "Cyrillic", codePoint: "U+04AE" },
    { char: "Υ", name: "Greek Capital Letter Upsilon", script: "Greek", codePoint: "U+03A5" },
    { char: "Ꭹ", name: "Cherokee Letter Gi", script: "Cherokee", codePoint: "U+13A9" },
    { char: "ꓬ", name: "Lisu Letter Ya", script: "Lisu", codePoint: "U+A4EC" },
    { char: "Ⲩ", name: "Coptic Capital Letter Ua", script: "Coptic", codePoint: "U+2CA8" },
  ],
  Z: [
    { char: "Ζ", name: "Greek Capital Letter Zeta", script: "Greek", codePoint: "U+0396" },
    { char: "Ꮓ", name: "Cherokee Letter No", script: "Cherokee", codePoint: "U+13C3" },
    { char: "ꓜ", name: "Lisu Letter Dza", script: "Lisu", codePoint: "U+A4DC" },
  ],

  // Lowercase a–z
  a: [
    { char: "а", name: "Cyrillic Small Letter A", script: "Cyrillic", codePoint: "U+0430" },
    { char: "ɑ", name: "Latin Small Letter Alpha", script: "Latin Extended", codePoint: "U+0251" },
  ],
  b: [
    { char: "Ꮟ", name: "Cherokee Letter Si", script: "Cherokee", codePoint: "U+13CF" },
    { char: "ꭵ", name: "Cherokee Small Letter V", script: "Cherokee", codePoint: "U+AB75" },
  ],
  c: [
    { char: "с", name: "Cyrillic Small Letter Es", script: "Cyrillic", codePoint: "U+0441" },
    { char: "ϲ", name: "Greek Lunate Sigma Symbol", script: "Greek", codePoint: "U+03F2" },
    { char: "ꮯ", name: "Cherokee Small Letter Tli", script: "Cherokee", codePoint: "U+ABAF" },
    { char: "ᴄ", name: "Latin Letter Small Capital C", script: "Latin Extended", codePoint: "U+1D04" },
  ],
  d: [
    { char: "ԁ", name: "Cyrillic Small Letter Komi De", script: "Cyrillic", codePoint: "U+0501" },
    { char: "Ꮷ", name: "Cherokee Letter Tsu", script: "Cherokee", codePoint: "U+13E7" },
    { char: "ⅾ", name: "Small Roman Numeral Five Hundred", script: "Letterlike", codePoint: "U+217E" },
  ],
  e: [
    { char: "е", name: "Cyrillic Small Letter Ie", script: "Cyrillic", codePoint: "U+0435" },
    { char: "ꭼ", name: "Cherokee Small Letter Gv", script: "Cherokee", codePoint: "U+AB7C" },
  ],
  f: [
    { char: "ƒ", name: "Latin Small Letter F with Hook", script: "Latin Extended", codePoint: "U+0192" },
  ],
  g: [
    { char: "ɡ", name: "Latin Small Letter Script G", script: "Latin Extended", codePoint: "U+0261" },
    { char: "ց", name: "Armenian Small Letter Co", script: "Armenian", codePoint: "U+0581" },
  ],
  h: [
    { char: "һ", name: "Cyrillic Small Letter Shha", script: "Cyrillic", codePoint: "U+04BB" },
    { char: "հ", name: "Armenian Small Letter Ho", script: "Armenian", codePoint: "U+0570" },
    { char: "Ꮒ", name: "Cherokee Letter Ni", script: "Cherokee", codePoint: "U+13C2" },
    { char: "ꮒ", name: "Cherokee Small Letter Ni", script: "Cherokee", codePoint: "U+AB92" },
  ],
  i: [
    { char: "і", name: "Cyrillic Small Letter Byelorussian-Ukrainian I", script: "Cyrillic", codePoint: "U+0456" },
    { char: "ι", name: "Greek Small Letter Iota", script: "Greek", codePoint: "U+03B9" },
    { char: "ⅰ", name: "Small Roman Numeral One", script: "Letterlike", codePoint: "U+2170" },
  ],
  j: [
    { char: "ј", name: "Cyrillic Small Letter Je", script: "Cyrillic", codePoint: "U+0458" },
    { char: "ϳ", name: "Greek Letter Yot", script: "Greek", codePoint: "U+03F3" },
  ],
  k: [
    { char: "к", name: "Cyrillic Small Letter Ka", script: "Cyrillic", codePoint: "U+043A" },
    { char: "κ", name: "Greek Small Letter Kappa", script: "Greek", codePoint: "U+03BA" },
    { char: "ĸ", name: "Latin Small Letter Kra", script: "Latin Extended", codePoint: "U+0138" },
  ],
  l: [
    { char: "ӏ", name: "Cyrillic Small Letter Palochka", script: "Cyrillic", codePoint: "U+04CF" },
    { char: "ⅼ", name: "Small Roman Numeral Fifty", script: "Letterlike", codePoint: "U+217C" },
    { char: "ꮮ", name: "Cherokee Small Letter Tle", script: "Cherokee", codePoint: "U+ABAE" },
  ],
  m: [
    { char: "ⅿ", name: "Small Roman Numeral One Thousand", script: "Letterlike", codePoint: "U+217F" },
    { char: "ꮇ", name: "Cherokee Small Letter Lu", script: "Cherokee", codePoint: "U+AB87" },
  ],
  n: [
    { char: "ո", name: "Armenian Small Letter Vo", script: "Armenian", codePoint: "U+0578" },
    { char: "ռ", name: "Armenian Small Letter Ra", script: "Armenian", codePoint: "U+057C" },
    { char: "ꮔ", name: "Cherokee Small Letter Nu", script: "Cherokee", codePoint: "U+AB94" },
  ],
  o: [
    { char: "о", name: "Cyrillic Small Letter O", script: "Cyrillic", codePoint: "U+043E" },
    { char: "ο", name: "Greek Small Letter Omicron", script: "Greek", codePoint: "U+03BF" },
    { char: "օ", name: "Armenian Small Letter Oh", script: "Armenian", codePoint: "U+0585" },
    { char: "ⲟ", name: "Coptic Small Letter O", script: "Coptic", codePoint: "U+2C9F" },
    { char: "ᴏ", name: "Latin Letter Small Capital O", script: "Latin Extended", codePoint: "U+1D0F" },
  ],
  p: [
    { char: "р", name: "Cyrillic Small Letter Er", script: "Cyrillic", codePoint: "U+0440" },
    { char: "ρ", name: "Greek Small Letter Rho", script: "Greek", codePoint: "U+03C1" },
    { char: "ⲣ", name: "Coptic Small Letter Ro", script: "Coptic", codePoint: "U+2CA3" },
    { char: "ꮲ", name: "Cherokee Small Letter Tlv", script: "Cherokee", codePoint: "U+ABB2" },
  ],
  q: [
    { char: "ԛ", name: "Cyrillic Small Letter Qa", script: "Cyrillic", codePoint: "U+051B" },
    { char: "զ", name: "Armenian Small Letter Za", script: "Armenian", codePoint: "U+0566" },
  ],
  r: [
    { char: "ꮁ", name: "Cherokee Small Letter Hu", script: "Cherokee", codePoint: "U+AB81" },
    { char: "г", name: "Cyrillic Small Letter Ghe", script: "Cyrillic", codePoint: "U+0433" },
  ],
  s: [
    { char: "ѕ", name: "Cyrillic Small Letter Dze", script: "Cyrillic", codePoint: "U+0455" },
    { char: "ꮪ", name: "Cherokee Small Letter Du", script: "Cherokee", codePoint: "U+ABAA" },
  ],
  t: [
    { char: "ꮂ", name: "Cherokee Small Letter Hv", script: "Cherokee", codePoint: "U+AB82" },
    { char: "τ", name: "Greek Small Letter Tau", script: "Greek", codePoint: "U+03C4" },
  ],
  u: [
    { char: "ս", name: "Armenian Small Letter Seh", script: "Armenian", codePoint: "U+057D" },
    { char: "υ", name: "Greek Small Letter Upsilon", script: "Greek", codePoint: "U+03C5" },
    { char: "ᴜ", name: "Latin Letter Small Capital U", script: "Latin Extended", codePoint: "U+1D1C" },
  ],
  v: [
    { char: "ѵ", name: "Cyrillic Small Letter Izhitsa", script: "Cyrillic", codePoint: "U+0475" },
    { char: "ν", name: "Greek Small Letter Nu", script: "Greek", codePoint: "U+03BD" },
    { char: "ᴠ", name: "Latin Letter Small Capital V", script: "Latin Extended", codePoint: "U+1D20" },
    { char: "ꮩ", name: "Cherokee Small Letter Do", script: "Cherokee", codePoint: "U+ABA9" },
  ],
  w: [
    { char: "ԝ", name: "Cyrillic Small Letter We", script: "Cyrillic", codePoint: "U+051D" },
    { char: "ᴡ", name: "Latin Letter Small Capital W", script: "Latin Extended", codePoint: "U+1D21" },
    { char: "ꮃ", name: "Cherokee Small Letter La", script: "Cherokee", codePoint: "U+AB83" },
    { char: "ꮤ", name: "Cherokee Small Letter Ta", script: "Cherokee", codePoint: "U+ABA4" },
  ],
  x: [
    { char: "х", name: "Cyrillic Small Letter Ha", script: "Cyrillic", codePoint: "U+0445" },
    { char: "χ", name: "Greek Small Letter Chi", script: "Greek", codePoint: "U+03C7" },
    { char: "ⲭ", name: "Coptic Small Letter Khi", script: "Coptic", codePoint: "U+2CAD" },
    { char: "ⅹ", name: "Small Roman Numeral Ten", script: "Letterlike", codePoint: "U+2179" },
  ],
  y: [
    { char: "у", name: "Cyrillic Small Letter U", script: "Cyrillic", codePoint: "U+0443" },
    { char: "ү", name: "Cyrillic Small Letter Straight U", script: "Cyrillic", codePoint: "U+04AF" },
    { char: "γ", name: "Greek Small Letter Gamma", script: "Greek", codePoint: "U+03B3" },
  ],
  z: [
    { char: "ᴢ", name: "Latin Letter Small Capital Z", script: "Latin Extended", codePoint: "U+1D22" },
    { char: "ꮓ", name: "Cherokee Small Letter No", script: "Cherokee", codePoint: "U+AB93" },
  ],
};

export const ALL_SCRIPTS: HomoglyphScript[] = [
  "Cyrillic",
  "Greek",
  "Cherokee",
  "Coptic",
  "Lisu",
  "Canadian Syllabics",
  "Armenian",
  "Latin Extended",
  "Letterlike",
  "Math",
];

export const ALPHABET_KEYS: string[] = Object.keys(HOMOGLYPHS);
