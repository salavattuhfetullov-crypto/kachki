import {createServer} from 'node:http'
import {Readable} from 'node:stream'
import {createReadStream} from 'node:fs'
import {stat, readFile, realpath} from 'node:fs/promises'
import {resolve, sep, extname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {LocalStore} from './local-store.mjs'
import {Api} from './api.mjs'

const root=fileURLToPath(new URL('../dist/',import.meta.url))
const database=fileURLToPath(new URL('./data/kachki.sqlite',import.meta.url))
const types={
  '.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8',
  '.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp',
  '.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.avif':'image/avif','.ico':'image/x-icon',
  '.woff':'font/woff','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg',
  '.m4a':'audio/mp4','.mp4':'video/mp4','.glb':'model/gltf-binary','.wasm':'application/wasm','.bin':'application/octet-stream'
}
function stop(res,status=404) {
  if(res.headersSent)return res.destroy()
  res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'})
  res.end(status===404?'Файл не найден':'Запрос отклонён')
}
async function files(url,req,res,dist) {
  if(req.method!=='GET' && req.method!=='HEAD')return stop(res,405)
  let rel=decodeURIComponent(url.pathname).replace(/^\/kachki(?=\/|$)/,'').replace(/^\//,'')
  if(!rel)rel='index.html'
  const type=types[extname(rel).toLowerCase()]
  if(!type || rel.split('/').some(x=>!x || x.startsWith('.') || /[\\:\0]/.test(x)))return stop(res)
  const base=await realpath(dist)
  const path=await realpath(resolve(base,rel))
  if(!path.startsWith(base+sep))return stop(res)
  const info=await stat(path)
  if(!info.isFile())return stop(res)
  const headers={'Content-Type':type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin'}
  if(rel==='index.html') {
    const html=(await readFile(path,'utf8')).replace(/<head\b[^>]*>/i,'$&<meta name="kachki-api" content="self">')
    res.writeHead(200,{...headers,'Content-Length':Buffer.byteLength(html)})
    return res.end(req.method==='HEAD'?undefined:html)
  }
  res.writeHead(200,{...headers,'Content-Length':info.size})
  if(req.method==='HEAD')return res.end()
  createReadStream(path).on('error',()=>res.destroy()).pipe(res)
}

export function createLocal({file=database,clock=Date.now,dist=root,rules,allowed='',debug=false}={}) {
  const db=new LocalStore(file,clock)
  const api=new Api(db,{rules,allowed,debug})
  const server=createServer({maxHeaderSize:8192,requestTimeout:15000,headersTimeout:12000},async (req,res)=>{
    try {
      const host=req.headers.host||''
      if(!/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/i.test(host) ||
        !req.url?.startsWith('/') || req.url.startsWith('//') || req.url.includes('\\'))return stop(res,400)
      const url=new URL(req.url,'http://'+host)
      if(!url.pathname.startsWith('/api/')) return await files(url,req,res,dist)
      const method=req.method
      const body=method==='POST'?Readable.toWeb(req):null
      const response=await api.fetch(new Request(url,{method,headers:req.headers,body,duplex:'half'}),req.socket.remoteAddress)
      if(!req.complete)req.resume()
      res.writeHead(response.status,Object.fromEntries(response.headers))
      res.end(Buffer.from(await response.arrayBuffer()))
    } catch (e) {
      if(debug && !['ENOENT','ENOTDIR'].includes(e.code))console.warn(e)
      stop(res)
    }
  })
  server.on('close',()=>db.close())
  return {server,db,api}
}
export async function startLocal({port=8787,...opts}={}) {
  const service=createLocal(opts)
  const {server,db}=service
  await new Promise((ok,fail)=>{
    function onError(e){db.close();fail(e)}
    server.once('error',onError)
    server.listen(port,'127.0.0.1',()=>{server.off('error',onError);ok()})
  })
  const base='http://127.0.0.1:'+server.address().port
  const stop=()=>new Promise(resolve=>server.close(resolve))
  return {...service,base,stop}
}
