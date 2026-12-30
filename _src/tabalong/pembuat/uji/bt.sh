# membangun mesin 3D sebagai modul terpisah untuk uji
cd /home/claude/hub/_src/tabalong && node -e "require('/home/claude/tiga/node_modules/esbuild').buildSync({entryPoints:['js/tiga/gambar3d.js'],bundle:true,format:'esm',target:'es2020',outfile:'/tmp/game/main/tiga.js',minify:!!process.env.MIN});console.log('tiga',require('fs').statSync('/tmp/game/main/tiga.js').size>>10,'KB')"
