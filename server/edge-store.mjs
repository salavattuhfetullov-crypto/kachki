import { Store } from './store.mjs'

// SQL bindings on the edge use ArrayBuffer for BLOBs. Copy exactly the view,
// not the full backing allocation of a Node Buffer from the shared pool.
const binding = x => ArrayBuffer.isView(x) ? Uint8Array.from(x).buffer : x
function row(object) {
  if (!object) return
  for (const [key,x] of Object.entries(object)) if (x instanceof ArrayBuffer) object[key] = new Uint8Array(x)
  return object
}
function facade(sql) {
  return {
    exec(source) { sql.exec(source).toArray() },
    prepare(source) {
      const cursor = args => sql.exec(source, ...args.map(binding))
      return {
        all(...args) {return cursor(args).toArray().map(row)},
        get(...args) {return row(cursor(args).toArray()[0])},
        run(...args) {
          const res=cursor(args)
          res.toArray()
          return {changes:res.rowsWritten}
        }
      }
    },
    close() {}
  }
}
export class EdgeStore extends Store {
  constructor(storage, sources, clock=Date.now) {
    super(facade(storage.sql),clock)
    this.storage = storage
    this.migrate(sources)
  }
  transaction(fn) {
    return this.storage.transactionSync(() => {
      const result = fn()
      if (result?.then) throw new Error('Async work inside SQLite transaction')
      return result
    })
  }
}
