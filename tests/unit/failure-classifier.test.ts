import { describe, expect, it } from 'vitest';
import { classifyFailure } from '../../src/core/failure-classifier.js';

describe('classifyFailure', () => {
  it('distinguishes automation defects from environment failures', () => {
    expect(classifyFailure('locator resolved to no elements').category).toBe('automation_defect');
    expect(classifyFailure('connect ECONNREFUSED 127.0.0.1').category).toBe('environment_failure');
  });

  it('does not invent a high-confidence diagnosis', () => {
    const result = classifyFailure('something unusual happened');
    expect(result.category).toBe('unknown');
    expect(result.confidence).toBeLessThan(0.5);
  });
});
