/**
 * Generates a cryptographically secure random password
 * Uses Web Crypto API for secure randomness
 */

interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

export const generatePassword = (options: PasswordOptions): string => {
  const { length, uppercase, lowercase, numbers, symbols } = options;

  // Build character set based on options
  let charset = "";
  if (uppercase) charset += UPPERCASE;
  if (lowercase) charset += LOWERCASE;
  if (numbers) charset += NUMBERS;
  if (symbols) charset += SYMBOLS;

  // Ensure at least one character type is selected
  if (charset.length === 0) {
    throw new Error("At least one character type must be selected");
  }

  // Use crypto.getRandomValues for cryptographically secure randomness
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  let password = "";
  for (let i = 0; i < length; i++) {
    // Use modulo to map the random value to our charset
    password += charset[array[i] % charset.length];
  }

  return password;
};
