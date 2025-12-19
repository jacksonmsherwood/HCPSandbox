/**
 * Validation utilities for form inputs
 */

import { VALIDATION } from '../constants';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validates room dimensions (length, width, height)
 */
export const validateDimensions = (
  length: number,
  width: number,
  height: number
): ValidationResult => {
  const { MIN_LENGTH, MAX_LENGTH, MIN_WIDTH, MAX_WIDTH, MIN_HEIGHT, MAX_HEIGHT } =
    VALIDATION.DIMENSIONS;

  // Check if values are positive
  if (length <= 0 || width <= 0 || height <= 0) {
    return {
      isValid: false,
      error: 'All dimensions must be positive numbers',
    };
  }

  // Check if values are within reasonable limits
  if (length > MAX_LENGTH || width > MAX_WIDTH || height > MAX_HEIGHT) {
    return {
      isValid: false,
      error: `Dimensions exceed maximum allowed (L: ${MAX_LENGTH}', W: ${MAX_WIDTH}', H: ${MAX_HEIGHT}')`,
    };
  }

  if (length < MIN_LENGTH || width < MIN_WIDTH || height < MIN_HEIGHT) {
    return {
      isValid: false,
      error: 'Dimensions are too small',
    };
  }

  return { isValid: true };
};

/**
 * Validates a single dimension value (length, width, or height)
 */
export const validateDimension = (
  value: number,
  type: 'length' | 'width' | 'height'
): ValidationResult => {
  const { MIN_LENGTH, MAX_LENGTH, MIN_WIDTH, MAX_WIDTH, MIN_HEIGHT, MAX_HEIGHT } =
    VALIDATION.DIMENSIONS;

  const limits = {
    length: { min: MIN_LENGTH, max: MAX_LENGTH, label: 'Length' },
    width: { min: MIN_WIDTH, max: MAX_WIDTH, label: 'Width' },
    height: { min: MIN_HEIGHT, max: MAX_HEIGHT, label: 'Height' },
  };

  const { min, max, label } = limits[type];

  if (value <= 0) {
    return {
      isValid: false,
      error: `${label} must be positive`,
    };
  }

  if (value > max) {
    return {
      isValid: false,
      error: `${label} must be less than ${max} feet`,
    };
  }

  if (value < min) {
    return {
      isValid: false,
      error: `${label} must be at least ${min} foot`,
    };
  }

  return { isValid: true };
};

/**
 * Validates number of paint coats
 */
export const validateCoats = (coats: number): ValidationResult => {
  const { MIN, MAX } = VALIDATION.COATS;

  if (coats < MIN || coats > MAX) {
    return {
      isValid: false,
      error: `Number of coats must be between ${MIN} and ${MAX}`,
    };
  }

  return { isValid: true };
};

/**
 * Validates that a string input is a valid positive number
 */
export const validateNumberInput = (value: string): ValidationResult => {
  const num = parseFloat(value);

  if (isNaN(num)) {
    return {
      isValid: false,
      error: 'Please enter a valid number',
    };
  }

  if (num <= 0) {
    return {
      isValid: false,
      error: 'Value must be greater than zero',
    };
  }

  return { isValid: true };
};
