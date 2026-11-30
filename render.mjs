/* Reproduce the user's Lanczos3 export; recompress PNG scanlines without changing pixels. */
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {inflateSync,deflateSync,constants as zip} from 'node:zlib';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';

const require=createRequire(import.meta.url),sharp=require('sharp');
const root=path.dirname(fileURLToPath(import.meta.url));
const helper=process.env.MAKEFUN_RENDER_HELPER||'G:/bounties/fast-render.mjs';
const stage=path.join(root,'.makefun-kit','reproduce-stage.png');
const target=path.resolve(process.argv[2]||path.join(root,'entry.png'));
fs.mkdirSync(path.dirname(stage),{recursive:true});
const command=spawnSync(process.execPath,[
  '--experimental-loader',pathToFileURL(path.join(root,'global-modules.mjs')).href,
  helper,path.join(root,'index.html'),stage,'infographic'
],{cwd:root,encoding:'utf8'});
if(command.status!==0)throw new Error(command.stderr||command.stdout||'Shared render helper failed');
const base=await sharp(fs.readFileSync(stage)).png({palette:true,colours:256,dither:0,compressionLevel:9,effort:10}).toBuffer();
const chunks=[];
for(let offset=8;offset<base.length;){
  const length=base.readUInt32BE(offset),end=offset+length+12;
  chunks.push({type:base.toString('ascii',offset+4,offset+8),data:base.subarray(offset+8,end-4),bytes:base.subarray(offset,end)});
  offset=end;
}
const checksumTable=Array.from({length:256},(_,n)=>{for(let bit=0;bit<8;bit++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;});
function pngChunk(type,data){
  const result=Buffer.alloc(data.length+12);result.writeUInt32BE(data.length);result.write(type,4,4,'ascii');data.copy(result,8);
  let crc=0xFFFFFFFF;for(const byte of result.subarray(4,-4))crc=checksumTable[(crc^byte)&255]^(crc>>>8);
  result.writeUInt32BE((crc^0xFFFFFFFF)>>>0,result.length-4);return result;
}
const scanlines=inflateSync(Buffer.concat(chunks.filter(c=>c.type==='IDAT').map(c=>c.data)));
let exported=base;
for(const strategy of [zip.Z_DEFAULT_STRATEGY,zip.Z_FILTERED,zip.Z_RLE,zip.Z_FIXED]){
  const compressed=deflateSync(scanlines,{level:9,memLevel:9,strategy}),parts=[base.subarray(0,8)];let inserted=false;
  for(const chunk of chunks){if(chunk.type==='IDAT'){if(!inserted){parts.push(pngChunk('IDAT',compressed));inserted=true;}}else parts.push(chunk.bytes);}
  const candidate=Buffer.concat(parts);if(candidate.length<exported.length)exported=candidate;
}
const before=await sharp(base).raw().toBuffer(),after=await sharp(exported).raw().toBuffer();
if(!before.equals(after))throw new Error('Lossless PNG recompression changed pixels');
if(exported.length>=350000)throw new Error('The reproduced image exceeds the 350000-byte target');
fs.writeFileSync(target,exported);fs.unlinkSync(stage);
console.log(JSON.stringify({file:target,bytes:exported.length,quantizedBytes:base.length,losslessSavings:base.length-exported.length,sha256:crypto.createHash('sha256').update(exported).digest('hex')}));
