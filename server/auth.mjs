import { scrypt, timingSafeEqual, randomBytes } from 'node:crypto'
import { promisify } from 'node:util'
import { check, fail, key, digest } from './store.mjs'

const kdf = promisify(scrypt)
const sessionMs = 7 * 86400000
const dummySalt = new Uint8Array(16)
const dummyHash = new Uint8Array(32)

export class Auth {
  constructor(db, profiles) {
    this.db = db
    this.profiles = profiles
    this.attempts = new Map()
    this.busy = 0
  }
  require(header) {
    const match = /^Bearer ([a-zA-Z0-9_-]{43})$/.exec(header || '')
    return this.lookup(match && digest(match[1]))
  }
  lookup(sid) {
    const session = sid && this.db.get('SELECT s.sid,s.uid,s.slot,u.name FROM sessions s JOIN users u ON u.id=s.uid WHERE s.sid=? AND s.expires>?', sid, this.db.now())
    check(session, 'UNAUTHORIZED', 'Войдите в профиль заново', 401)
    return session
  }
  async sign(action, data, ip) {
    const name = typeof data.name === 'string' ? data.name.normalize('NFKC').trim().replace(/ +/g, ' ') : ''
    const login = name.toLowerCase(), password = data.password
    check(/^[а-яёa-z0-9 _-]{3,24}$/i.test(name) && /[а-яёa-z0-9]/i.test(name),
      'BAD_NAME', 'Для имени нужны 3–24 буквы или цифры. Допустимы пробел, дефис и подчёркивание')
    check(typeof password === 'string' && [...password].length >= 8 && password.length <= 128,
      'BAD_PASSWORD', 'Пароль должен содержать от 8 до 128 символов')
    const now = this.db.now()
    const bucket = ip + '/' + login
    for (const [k,limit] of [[ip,36],[bucket,8]]) {
      let record = this.attempts.get(k)
      if (!record || record.until <= now) {
        record = {count:0, until:now + 5 * 60000}
        this.attempts.set(k, record)
      }
      check(++record.count <= limit && this.busy < (this.db.storage ? 2 : 3),
        'RATE', 'Слишком много попыток. Попробуйте позже', 429)
    }
    const signup = action === 'register'
    const found = this.db.get('SELECT * FROM users WHERE login=?', login)
    const salt = signup ? randomBytes(16) : found?.salt || dummySalt
    let hash
    ++this.busy
    try {
      hash = await kdf(password, salt, 32, {N:32768, r:8, p:3, maxmem:48 * 1024 * 1024})
    } finally { --this.busy }
    if (!signup && (!timingSafeEqual(hash, found?.digest || dummyHash) || !found)) {
      fail(401, 'BAD_LOGIN', 'Неверное имя или пароль')
    }
    const uid = signup ? key('u_') : found.id
    const token = randomBytes(32).toString('base64url')
    this.db.transaction(() => {
      if (signup) {
        check(!this.db.get('SELECT 1 FROM users WHERE login=?', login),
          'NAME_TAKEN', 'Это имя уже занято', 409)
        this.db.run('INSERT INTO users(id,login,name,salt,digest,created) VALUES(?,?,?,?,?,?)', uid, login, name, salt, hash, now)
        for (const slot of [0,1]) this.profiles.create(uid, slot)
      }
      const slot = this.db.get('SELECT last_slot FROM users WHERE id=?', uid).last_slot
      this.db.run('INSERT INTO sessions(sid,uid,slot,expires) VALUES(?,?,?,?)', digest(token), uid, slot, this.db.now() + sessionMs)
    })
    this.attempts.delete(bucket)
    return {token, ...this.profiles.view(this.require('Bearer ' + token))}
  }
  logout(auth) {
    this.db.run('DELETE FROM sessions WHERE sid=?', auth.sid)
    return {ok:true}
  }
  maintain() {
    const now = this.db.now()
    this.db.run('DELETE FROM sessions WHERE expires<=?', now)
    for (const [k,v] of this.attempts) if (now >= v.until) this.attempts.delete(k)
  }
}
