import {build,transform} from 'esbuild';
import {readFileSync as read, writeFileSync as write,copyFileSync as copy} from 'node:fs';
import {createHash} from 'node:crypto';
const shared={target:['chrome96','safari15','firefox103'],charset:'utf8',minify:true,legalComments:'none'};
await build({...shared, entryPoints:['src/main.js'],bundle:true,format:'iife',platform:'browser',outfile:'game.js'});
const styles=['core','modal','hud','duel','trials','titans','pets','journey','forge','atlas','social','campaign'].map(n=>read('src/'+n+'.css','utf8')).join('\n');
const css=(await transform(styles,{...shared,loader:'css'})).code;
write('game.css',css);
const html=read('src/index.html','utf8');
const version=createHash('sha256').update(read('game.js')).update(css).update(html).update(read('src/worker.js')).digest('hex').slice(0,12);
write('index.html',html.replaceAll('__V__',version).replaceAll('__GAME_BYTES__',String(read('game.js').length)).replaceAll('__GAME_HASH__',createHash('sha256').update(read('game.js')).digest('hex')));
write('worker.js',read('src/worker.js','utf8').replaceAll('__V__',version));
copy('src/game.webmanifest','game.webmanifest');
console.log('Готово',version);

const {mkdirSync,cpSync}=await import('node:fs');
mkdirSync('dist',{recursive:true});
for(const entry of ['index.html','game.js','game.css','worker.js','game.webmanifest','audio','art','fonts','licenses']){
 cpSync(entry,'dist/'+entry,{recursive:true});
}
