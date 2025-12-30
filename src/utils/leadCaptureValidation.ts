/**
 * Lead capture form validation utilities
 */

export interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

/**
 * Validates a name field (first or last name)
 * - At least 2 characters
 * - Allows letters, spaces, hyphens, apostrophes
 */
export function isValidName(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 2) return false;
  // Allow letters (including unicode), spaces, hyphens, apostrophes
  return /^[\p{L}\s'-]+$/u.test(trimmed);
}

/**
 * Validates an email address
 * - Basic format: something@something.tld
 * - No domain restrictions
 */
export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  return /^.+@.+\..+$/.test(trimmed);
}

/**
 * Validates a phone number
 * - Accepts digits, spaces, parentheses, hyphens, plus sign
 * - Requires at least 10 digits after stripping formatting
 */
export function isValidPhone(value: string): boolean {
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length >= 10;
}

/**
 * Validates all lead data fields
 */
export function isLeadValid(data: LeadData): boolean {
  return (
    isValidName(data.firstName) &&
    isValidName(data.lastName) &&
    isValidEmail(data.email) &&
    isValidPhone(data.phone)
  );
}
