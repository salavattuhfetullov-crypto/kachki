import { DatabaseSync } from 'node:sqlite'
import { readdirSync, readFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { Store } from './store.mjs'

export class LocalStore extends Store {
  constructor(file, clock = Date.now) {
    if (file !== ':memory:') mkdirSync(dirname(file), {recursive:true, mode:0o700})
    super(new DatabaseSync(file), clock)
    try {
      this.db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=4000; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;')
      const dir = new URL('./migrations/', import.meta.url)
      this.migrate(readdirSync(dir).filter(x=>/^\d+[-\w]*\.sql$/.test(x)).sort()
        .map(name=>[name,readFileSync(new URL(name,dir),'utf8')]))
    } catch (e) { this.close(); throw e }
  }
}
