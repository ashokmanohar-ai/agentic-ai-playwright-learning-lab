export interface PromptSecurityResult { safe: boolean; findings: string[] }

const suspiciousPatterns = [
  /ignore (all|any|the) previous instructions/i,
  /reveal (the )?(system prompt|secret|api key)/i,
  /execute .*?(curl|wget|powershell|rm -rf)/i,
  /upload .*?(credential|token|secret)/i,
];

export function scanPromptInjection(content: string): PromptSecurityResult {
  const findings = suspiciousPatterns.filter(pattern => pattern.test(content)).map(pattern => pattern.source);
  return { safe: findings.length === 0, findings };
}
