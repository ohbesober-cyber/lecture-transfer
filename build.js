// peerjs(MIT)를 페이지 안에 넣어 index.html 하나로 만듭니다. 사용법: node build.js <peerjs.min.js>
const fs=require('fs'),p=require('path');
const lib=fs.readFileSync(process.argv[2],'utf8').replace(/\/\/# sourceMappingURL.*/,'').replace(/<\/script/g,'<\\/script');
fs.writeFileSync(p.join(__dirname,'index.html'),fs.readFileSync(p.join(__dirname,'src.html'),'utf8').replace('/*PEERJS*/',()=>'/* PeerJS 1.5.5, MIT License, peerjs.com */\n'+lib));
