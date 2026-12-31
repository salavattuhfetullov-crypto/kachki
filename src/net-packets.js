// A code is a temporary invitation, not an account or a persistent identity.
// Only the two browsers know it. Bind ciphertext to the room AND direction.
const encode = new TextEncoder()
const decode = new TextDecoder()
const random = size => crypto.getRandomValues(new Uint8Array(size))
const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')

export const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export const createCode = () => Array.from(random(8), b => ALPHABET[b & 31]).join('')
export const nonce = (bytes = 10) => hex(random(bytes))

export async function makeChannel(code, host) {
  const subtle = crypto.subtle
  const secret = await subtle.importKey('raw', encode.encode(code), 'PBKDF2', false, ['deriveBits'])
  const material = new Uint8Array(await subtle.deriveBits({
    name: 'PBKDF2', hash: 'SHA-256', iterations: 180000,
    salt: encode.encode('ironduo/1/room')
  }, secret, 384))
  const base = 'ironduo/1/' + hex(material.subarray(32)) + '/'
  const key = await subtle.importKey('raw', material.subarray(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt'])
  material.fill(0)
  const inbound = base + (host ? 'g' : 'h')
  const outbound = base + (host ? 'h' : 'g')
  const tx = encode.encode(outbound), rx = encode.encode(inbound)
  return {
    inbound, outbound,
    async seal(message) {
      const iv = random(12)
      const encrypted = new Uint8Array(await subtle.encrypt({
        name: 'AES-GCM', iv, additionalData: tx
      }, key, encode.encode(JSON.stringify(message))))
      const packet = new Uint8Array(iv.length + encrypted.length)
      packet.set(iv)
      packet.set(encrypted, iv.length)
      return packet
    },
    async read(bytes) {
      if (bytes.length < 32 || bytes.length > 15500) return
      try {
        const clear = await subtle.decrypt({
          name: 'AES-GCM', iv: bytes.subarray(0, 12), additionalData: rx
        }, key, bytes.subarray(12))
        return JSON.parse(decode.decode(clear))
      } catch {
        // Public topics can contain unrelated or malformed messages.
      }
    }
  }
}
