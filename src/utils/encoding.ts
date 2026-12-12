/**
 * Encodes a UTF-8 string into raw Base64 without throwing Latin1 errors on
 * multi-byte Unicode characters.
 */
export function toUtf8Base64(text: string): string {
  if (!text) return "";
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

/**
 * Converts any Unicode string into RFC 2047 MIME encoded-word format:
 * `=?UTF-8?B?<base64>?=`
 */
export function toMimeBase64(text: string): string {
  if (!text) return "";
  return `=?UTF-8?B?${toUtf8Base64(text)}?=`;
}

/**
 * Converts a string into `\uXXXX` (or `\u{XXXXX}` for astral planes) hex escapes.
 */
export function toUnicodeEscapes(text: string): string {
  if (!text) return "";
  return Array.from(text)
    .map((char) => {
      const cp = char.codePointAt(0)!;
      return cp <= 0xffff
        ? `\\u${cp.toString(16).toUpperCase().padStart(4, "0")}`
        : `\\u{${cp.toString(16).toUpperCase()}}`;
    })
    .join("");
}
