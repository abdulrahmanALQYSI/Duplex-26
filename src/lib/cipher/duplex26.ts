/**
 * Duplex26 Cipher Implementation
 * Combines Caesar and Vigenère ciphers for enhanced security
 *
 * @authors Mira Nizar Mohammad Saleh
 *          Abdulrahman Hisham Alqaysi (https://github.com/abdulrahmanALQYSI)
 * @project Duplex26 - Educational Cryptography Project
 *
 * Encryption: Vigenère(Caesar(plaintext, shift), key)
 * Decryption: Caesar⁻¹(Vigenère⁻¹(ciphertext, key), shift)
 */

const ALPHABET_SIZE = 26
const UPPERCASE_A = 65
const LOWERCASE_A = 97

/**
 * Caesar Cipher - shifts each letter by a fixed amount
 */
function caesarEncrypt(text: string, shift: number): string {
  const normalizedShift = ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE

  return text
    .split('')
    .map((char) => {
      if (char >= 'A' && char <= 'Z') {
        return String.fromCharCode(
          ((char.charCodeAt(0) - UPPERCASE_A + normalizedShift) % ALPHABET_SIZE) + UPPERCASE_A
        )
      }
      if (char >= 'a' && char <= 'z') {
        return String.fromCharCode(
          ((char.charCodeAt(0) - LOWERCASE_A + normalizedShift) % ALPHABET_SIZE) + LOWERCASE_A
        )
      }
      return char // Non-alphabetic characters remain unchanged
    })
    .join('')
}

function caesarDecrypt(text: string, shift: number): string {
  return caesarEncrypt(text, -shift)
}

/**
 * Vigenère Cipher - uses a keyword to shift each letter differently
 */
function vigenereEncrypt(text: string, key: string): string {
  if (!key || key.length === 0) {
    throw new Error('Vigenère key cannot be empty')
  }

  const normalizedKey = key.toUpperCase().replace(/[^A-Z]/g, '')
  if (normalizedKey.length === 0) {
    throw new Error('Vigenère key must contain at least one letter')
  }

  let keyIndex = 0

  return text
    .split('')
    .map((char) => {
      if (char >= 'A' && char <= 'Z') {
        const shift = normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - UPPERCASE_A
        keyIndex++
        return String.fromCharCode(
          ((char.charCodeAt(0) - UPPERCASE_A + shift) % ALPHABET_SIZE) + UPPERCASE_A
        )
      }
      if (char >= 'a' && char <= 'z') {
        const shift = normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - UPPERCASE_A
        keyIndex++
        return String.fromCharCode(
          ((char.charCodeAt(0) - LOWERCASE_A + shift) % ALPHABET_SIZE) + LOWERCASE_A
        )
      }
      return char // Non-alphabetic characters remain unchanged
    })
    .join('')
}

function vigenereDecrypt(text: string, key: string): string {
  if (!key || key.length === 0) {
    throw new Error('Vigenère key cannot be empty')
  }

  const normalizedKey = key.toUpperCase().replace(/[^A-Z]/g, '')
  if (normalizedKey.length === 0) {
    throw new Error('Vigenère key must contain at least one letter')
  }

  let keyIndex = 0

  return text
    .split('')
    .map((char) => {
      if (char >= 'A' && char <= 'Z') {
        const shift = normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - UPPERCASE_A
        keyIndex++
        return String.fromCharCode(
          ((char.charCodeAt(0) - UPPERCASE_A - shift + ALPHABET_SIZE) % ALPHABET_SIZE) + UPPERCASE_A
        )
      }
      if (char >= 'a' && char <= 'z') {
        const shift = normalizedKey.charCodeAt(keyIndex % normalizedKey.length) - UPPERCASE_A
        keyIndex++
        return String.fromCharCode(
          ((char.charCodeAt(0) - LOWERCASE_A - shift + ALPHABET_SIZE) % ALPHABET_SIZE) + LOWERCASE_A
        )
      }
      return char // Non-alphabetic characters remain unchanged
    })
    .join('')
}

/**
 * Duplex26 Cipher - combines Caesar and Vigenère
 */
export function encrypt(plaintext: string, caesarShift: number, vigenereKey: string): string {
  // First apply Caesar cipher
  const caesarResult = caesarEncrypt(plaintext, caesarShift)
  // Then apply Vigenère cipher
  return vigenereEncrypt(caesarResult, vigenereKey)
}

export function decrypt(ciphertext: string, caesarShift: number, vigenereKey: string): string {
  // First reverse Vigenère cipher
  const vigenereResult = vigenereDecrypt(ciphertext, vigenereKey)
  // Then reverse Caesar cipher
  return caesarDecrypt(vigenereResult, caesarShift)
}

/**
 * Validate cipher parameters
 */
export function validateParams(caesarShift: number, vigenereKey: string): { valid: boolean; error?: string } {
  if (typeof caesarShift !== 'number' || isNaN(caesarShift)) {
    return { valid: false, error: 'Caesar shift must be a number' }
  }

  if (caesarShift < 0 || caesarShift > 25) {
    return { valid: false, error: 'Caesar shift must be between 0 and 25' }
  }

  if (!vigenereKey || typeof vigenereKey !== 'string') {
    return { valid: false, error: 'Vigenère key is required' }
  }

  const normalizedKey = vigenereKey.replace(/[^A-Za-z]/g, '')
  if (normalizedKey.length === 0) {
    return { valid: false, error: 'Vigenère key must contain at least one letter' }
  }

  return { valid: true }
}
