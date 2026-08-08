const SECRET_PATTERNS: ReadonlyArray<[RegExp, string]> = [
  [/\bBearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [REDACTED]'],
  [/(api[-_ ]?key["']?\s*[:=]\s*["']?)[^\s,"']+/gi, '$1[REDACTED]'],
  [/(password["']?\s*[:=]\s*["']?)[^\s,"']+/gi, '$1[REDACTED]'],
  [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[REDACTED_EMAIL]'],
];

export function redact(value: unknown): string {
  let output = typeof value === 'string' ? value : JSON.stringify(value);
  for (const [pattern, replacement] of SECRET_PATTERNS) output = output.replace(pattern, replacement);
  return output;
}
