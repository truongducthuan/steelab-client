type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogEntry {
  level: LogLevel
  message: string
  timestamp: Date
  context?: string
  data?: unknown
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}

class Logger {
  private minLevel: LogLevel = import.meta.env.DEV ? 'debug' : 'info'
  private logs: LogEntry[] = []
  private maxLogs = 1000

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.minLevel]
  }

  private formatMessage(entry: LogEntry): string {
    const timestamp = entry.timestamp.toISOString()
    const contextPrefix = entry.context ? `[${entry.context}] ` : ''
    return `${timestamp} [${entry.level.toUpperCase()}] ${contextPrefix}${entry.message}`
  }

  private log(level: LogLevel, message: string, context?: string, data?: unknown): void {
    if (!this.shouldLog(level)) return

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date(),
      context,
      data
    }

    // Store log entry
    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs.shift()
    }

    // Output to console in development
    if (import.meta.env.DEV) {
      const formattedMessage = this.formatMessage(entry)
      const consoleMethods: Record<LogLevel, typeof console.log> = {
        debug: console.debug,
        info: console.info,
        warn: console.warn,
        error: console.error
      }

      if (data !== undefined) {
        consoleMethods[level](formattedMessage, data)
      } else {
        consoleMethods[level](formattedMessage)
      }
    }
  }

  debug(message: string, context?: string, data?: unknown): void {
    this.log('debug', message, context, data)
  }

  info(message: string, context?: string, data?: unknown): void {
    this.log('info', message, context, data)
  }

  warn(message: string, context?: string, data?: unknown): void {
    this.log('warn', message, context, data)
  }

  error(message: string, context?: string, data?: unknown): void {
    this.log('error', message, context, data)
  }

  // Get recent logs (useful for debugging/error reporting)
  getLogs(level?: LogLevel): LogEntry[] {
    if (!level) return [...this.logs]
    return this.logs.filter(log => log.level === level)
  }

  // Clear logs
  clearLogs(): void {
    this.logs = []
  }

  // Set minimum log level
  setMinLevel(level: LogLevel): void {
    this.minLevel = level
  }
}

export const logger = new Logger()

// Convenience functions for common use cases
export const log = {
  debug: (message: string, data?: unknown) => logger.debug(message, undefined, data),
  info: (message: string, data?: unknown) => logger.info(message, undefined, data),
  warn: (message: string, data?: unknown) => logger.warn(message, undefined, data),
  error: (message: string, data?: unknown) => logger.error(message, undefined, data)
}
