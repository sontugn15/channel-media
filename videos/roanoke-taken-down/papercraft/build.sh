cd /home/claude/work/film
cat > plug.mjs <<'X'
import esbuild from 'esbuild';import path from 'path';
await esbuild.build({entryPoints:[process.argv[2]],outfile:process.argv[3],bundle:true,format:'iife',minify:process.argv[4]==='min',nodePaths:['/home/claude/work/node_modules'],plugins:[{name:'pc',setup(b){b.onResolve({filter:/^papercraft\//},a=>({path:path.join('/home/claude/work/film',a.path.slice(11))}))}}]});
X
cp plug.mjs ../plug.mjs; cd ..; node plug.mjs film/scene.js film/bundle.js
