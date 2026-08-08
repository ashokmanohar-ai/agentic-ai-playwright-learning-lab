import { redact } from './redaction.js';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogRecord {
  timestamp: string;
  level: LogLevel;
  event: string;
  data?: unknown;
}

export class Logger {
  constructor(private readonly minimumLevel: LogLevel = 'info') {}

  log(level: LogLevel, event: string, data?: unknown): void {
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    if (levels.indexOf(level) < levels.indexOf(this.minimumLevel)) return;
    const record: LogRecord = { timestamp: new Date().toISOString(), level, event, data };
    console.log(redact(record));
  }

  info(event: string, data?: unknown): void { this.log('info', event, data); }
  warn(event: string, data?: unknown): void { this.log('warn', event, data); }
  error(event: string, data?: unknown): void { this.log('error', event, data); }
}
