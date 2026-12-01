const encoder = new TextEncoder()
const decoder = new TextDecoder()

export const bytesToBase64 = (bytes) => btoa(String.fromCharCode(...bytes))
export const base64ToBytes = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0))

export async function generateKey() {
  return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt'])
}

export async function keyToBase64(key) {
  return bytesToBase64(new Uint8Array(await crypto.subtle.exportKey('raw', key)))
}

export async function base64ToKey(value) {
  return crypto.subtle.importKey('raw', base64ToBytes(value), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt'])
}

export async function encryptMessage(message, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(message))
  return { ciphertext: bytesToBase64(new Uint8Array(encrypted)), iv: bytesToBase64(iv) }
}

export async function decryptMessage(ciphertext, iv, key) {
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(iv) }, key, base64ToBytes(ciphertext))
  return decoder.decode(decrypted)
}

export function tamperBase64(value) {
  const bytes = base64ToBytes(value)
  bytes[0] = bytes[0] ^ 1
  return bytesToBase64(bytes)
}
