import { randomBytes, createHash } from 'node:crypto'

export function fail(status, code, message) {
  throw Object.assign(new Error(message), {status, code})
}
export function check(value, code = 'INVALID', message = 'Проверь данные запроса', status = 400) {
  if (!value) fail(status, code, message)
}
export const isInt = (n, max, min = 0) => Number.isSafeInteger(n) && n >= min && n <= max
export const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x)
export const key = (prefix = '') => prefix + randomBytes(12).toString('base64url')
export const digest = s => createHash('sha256').update(s).digest('hex')
export const isKey = x => typeof x === 'string' && /^[A-Za-z0-9._:-]{1,100}$/.test(x)
export const code = () => Array.from(randomBytes(8), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b & 31]).join('')

export class Store {
  constructor(db, clock = Date.now) {
    this.now = clock
    this.db = db
    this.sql = new Map()
  }
  migrate(sources) {
    this.db.exec('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY, applied INTEGER NOT NULL) STRICT')
    for (const [name,source] of sources) {
      this.transaction(() => {
        if (this.get('SELECT 1 FROM migrations WHERE name=?', name)) return
        this.db.exec(source)
        this.run('INSERT INTO migrations(name,applied) VALUES(?,?)', name, this.now())
      })
    }
  }
  statement(text) {
    if (!this.sql.has(text)) this.sql.set(text, this.db.prepare(text))
    return this.sql.get(text)
  }
  get(text, ...params) {return this.statement(text).get(...params)}
  all(text, ...params) {return this.statement(text).all(...params)}
  run(text, ...params) {return this.statement(text).run(...params)}
  transaction(fn) {
    this.db.exec('BEGIN IMMEDIATE')
    try {
      const result = fn()
      if (result?.then) throw new Error('Async work inside SQLite transaction')
      this.db.exec('COMMIT')
      return result
    } catch (error) {
      this.db.exec('ROLLBACK')
      throw error
    }
  }
  operation(auth, action, data, apply) {
    const {op, version, expected, ...body} = data
    check(typeof op === 'string' && op.length >= 8 && op.length <= 80 && isKey(op),
      'OP_REQUIRED', 'Требуется идентификатор операции')
    let fingerprint
    try { fingerprint=digest(JSON.stringify(action==='slot' ? {target:body.target} : body)) }
    catch {fail(400,'JSON','Повреждены данные запроса')}
    return this.transaction(() => {
      const prev = this.get('SELECT * FROM operations WHERE uid=? AND op=?', auth.uid, op)
      if (prev) {
        check(prev.action === action && prev.fingerprint === fingerprint,
          'OP_REUSED', 'Этот идентификатор относится к другой операции', 409)
        return JSON.parse(prev.result)
      }
      const result = apply()
      this.run('INSERT INTO operations(uid,op,action,fingerprint,result,created) VALUES(?,?,?,?,?,?)',
        auth.uid, op, action, fingerprint, JSON.stringify(result), this.now())
      return result
    })
  }
  close() {
    this.sql.clear()
    this.db.close()
  }
}
