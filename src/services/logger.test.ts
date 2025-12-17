import { describe, it, expect, beforeEach, vi } from 'vitest'
import { logger, log } from './logger'

describe('Logger Service', () => {
  beforeEach(() => {
    logger.clearLogs()
    vi.spyOn(console, 'debug').mockImplementation(() => {})
    vi.spyOn(console, 'info').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  describe('logging methods', () => {
    it('should log debug messages', () => {
      logger.debug('test debug message')
      const logs = logger.getLogs('debug')
      expect(logs).toHaveLength(1)
      expect(logs[0].message).toBe('test debug message')
      expect(logs[0].level).toBe('debug')
    })

    it('should log info messages', () => {
      logger.info('test info message')
      const logs = logger.getLogs('info')
      expect(logs).toHaveLength(1)
      expect(logs[0].message).toBe('test info message')
      expect(logs[0].level).toBe('info')
    })

    it('should log warn messages', () => {
      logger.warn('test warn message')
      const logs = logger.getLogs('warn')
      expect(logs).toHaveLength(1)
      expect(logs[0].message).toBe('test warn message')
      expect(logs[0].level).toBe('warn')
    })

    it('should log error messages', () => {
      logger.error('test error message')
      const logs = logger.getLogs('error')
      expect(logs).toHaveLength(1)
      expect(logs[0].message).toBe('test error message')
      expect(logs[0].level).toBe('error')
    })
  })

  describe('context and data', () => {
    it('should include context in log entry', () => {
      logger.info('message with context', 'TestContext')
      const logs = logger.getLogs()
      expect(logs[0].context).toBe('TestContext')
    })

    it('should include data in log entry', () => {
      const testData = { key: 'value', count: 42 }
      logger.info('message with data', 'TestContext', testData)
      const logs = logger.getLogs()
      expect(logs[0].data).toEqual(testData)
    })
  })

  describe('getLogs', () => {
    it('should return all logs when no level specified', () => {
      logger.debug('debug')
      logger.info('info')
      logger.warn('warn')
      logger.error('error')

      const allLogs = logger.getLogs()
      expect(allLogs).toHaveLength(4)
    })

    it('should filter logs by level', () => {
      logger.debug('debug')
      logger.info('info')
      logger.warn('warn')
      logger.error('error')

      expect(logger.getLogs('debug')).toHaveLength(1)
      expect(logger.getLogs('info')).toHaveLength(1)
      expect(logger.getLogs('warn')).toHaveLength(1)
      expect(logger.getLogs('error')).toHaveLength(1)
    })
  })

  describe('clearLogs', () => {
    it('should clear all logs', () => {
      logger.info('test 1')
      logger.info('test 2')
      expect(logger.getLogs()).toHaveLength(2)

      logger.clearLogs()
      expect(logger.getLogs()).toHaveLength(0)
    })
  })

  describe('convenience log functions', () => {
    it('should provide convenience functions', () => {
      log.debug('debug')
      log.info('info')
      log.warn('warn')
      log.error('error')

      expect(logger.getLogs()).toHaveLength(4)
    })

    it('should support data parameter in convenience functions', () => {
      const data = { test: true }
      log.info('info with data', data)

      const logs = logger.getLogs('info')
      expect(logs[0].data).toEqual(data)
    })
  })

  describe('log entry properties', () => {
    it('should include timestamp in log entry', () => {
      const before = new Date()
      logger.info('test')
      const after = new Date()

      const logs = logger.getLogs()
      expect(logs[0].timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime())
      expect(logs[0].timestamp.getTime()).toBeLessThanOrEqual(after.getTime())
    })
  })
})
