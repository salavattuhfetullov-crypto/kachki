import { startLocal } from './local.mjs'
import { trainGain, threshold } from '../src/balance.js'

const port=Number(process.env.PORT||8787)
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Проверь PORT')
const app=await startLocal({
  port, file:process.env.KACHKI_DB||undefined, allowed:process.env.KACHKI_ORIGIN||'',
  rules:{trainGain,threshold}
})
console.log('Качки V3 · '+app.base+'/')
console.log('База сохраняется на этом компьютере. Для остановки нажмите Ctrl+C.')
let stopping=false
async function halt() {
  if(stopping)return
  stopping=true
  await app.stop()
}
process.on('SIGINT',halt)
process.on('SIGTERM',halt)
