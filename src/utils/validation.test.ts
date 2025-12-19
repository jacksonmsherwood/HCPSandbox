/**
 * Validation Utilities Tests
 *
 * Example test file demonstrating TDD patterns for this project.
 * Tests are colocated with source files per CONSTITUTION.md Article II.
 */

import { describe, it, expect } from 'vitest';
import {
  validateDimensions,
  validateDimension,
  validateCoats,
  validateNumberInput,
} from './validation';

describe('validateDimensions', () => {
  it('returns valid for dimensions within range', () => {
    const result = validateDimensions(12, 10, 8);

    expect(result.isValid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  it('returns error when length is zero or negative', () => {
    const result = validateDimensions(0, 10, 8);

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('All dimensions must be positive numbers');
  });

  it('returns error when width is zero or negative', () => {
    const result = validateDimensions(12, -5, 8);

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('All dimensions must be positive numbers');
  });

  it('returns error when height is zero or negative', () => {
    const result = validateDimensions(12, 10, 0);

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('All dimensions must be positive numbers');
  });

  it('returns error when dimensions exceed maximum', () => {
    const result = validateDimensions(150, 10, 8);

    expect(result.isValid).toBe(false);
    expect(result.error).toContain('exceed maximum');
  });

  it('returns error when dimensions are below minimum', () => {
    const result = validateDimensions(0.5, 10, 8);

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Dimensions are too small');
  });
});

describe('validateDimension', () => {
  describe('length validation', () => {
    it('returns valid for length within range', () => {
      const result = validateDimension(50, 'length');

      expect(result.isValid).toBe(true);
    });

    it('returns error for length exceeding maximum', () => {
      const result = validateDimension(150, 'length');

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Length');
      expect(result.error).toContain('less than');
    });
  });

  describe('width validation', () => {
    it('returns valid for width within range', () => {
      const result = validateDimension(25, 'width');

      expect(result.isValid).toBe(true);
    });

    it('returns error for negative width', () => {
      const result = validateDimension(-10, 'width');

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Width');
      expect(result.error).toContain('positive');
    });
  });

  describe('height validation', () => {
    it('returns valid for height within range', () => {
      const result = validateDimension(9, 'height');

      expect(result.isValid).toBe(true);
    });

    it('returns error for height exceeding maximum (20ft)', () => {
      const result = validateDimension(25, 'height');

      expect(result.isValid).toBe(false);
      expect(result.error).toContain('Height');
    });
  });
});

describe('validateCoats', () => {
  it('returns valid for 1 coat', () => {
    const result = validateCoats(1);

    expect(result.isValid).toBe(true);
  });

  it('returns valid for 2 coats', () => {
    const result = validateCoats(2);

    expect(result.isValid).toBe(true);
  });

  it('returns valid for 3 coats (maximum)', () => {
    const result = validateCoats(3);

    expect(result.isValid).toBe(true);
  });

  it('returns error for 0 coats', () => {
    const result = validateCoats(0);

    expect(result.isValid).toBe(false);
    expect(result.error).toContain('between 1 and 3');
  });

  it('returns error for more than 3 coats', () => {
    const result = validateCoats(5);

    expect(result.isValid).toBe(false);
    expect(result.error).toContain('between 1 and 3');
  });
});

describe('validateNumberInput', () => {
  it('returns valid for positive number string', () => {
    const result = validateNumberInput('42');

    expect(result.isValid).toBe(true);
  });

  it('returns valid for decimal number string', () => {
    const result = validateNumberInput('3.14');

    expect(result.isValid).toBe(true);
  });

  it('returns error for non-numeric string', () => {
    const result = validateNumberInput('abc');

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Please enter a valid number');
  });

  it('returns error for empty string', () => {
    const result = validateNumberInput('');

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Please enter a valid number');
  });

  it('returns error for zero', () => {
    const result = validateNumberInput('0');

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Value must be greater than zero');
  });

  it('returns error for negative number', () => {
    const result = validateNumberInput('-5');

    expect(result.isValid).toBe(false);
    expect(result.error).toBe('Value must be greater than zero');
  });
});
