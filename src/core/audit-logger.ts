import { mkdir, appendFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { redact } from './redaction.js';

export interface AuditEvent {
  runId: string;
  actor: string;
  action: string;
  decision: 'allow' | 'deny' | 'review';
  reason: string;
  metadata?: Record<string, unknown>;
}

export class AuditLogger {
  constructor(private readonly path: string) {}

  async record(event: AuditEvent): Promise<void> {
    await mkdir(dirname(this.path), { recursive: true });
    const line = redact({ timestamp: new Date().toISOString(), ...event });
    await appendFile(this.path, `${line}\n`, 'utf8');
  }
}
