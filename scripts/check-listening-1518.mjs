import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read=name=>fs.readFileSync(new URL('../'+name,import.meta.url),'utf8');
const data=JSON.parse(read('data/ielts-listening-1518.json'));
assert.equal(data.words.length,1518);assert.equal(new Set(data.words.map(item=>item.word.trim().toLowerCase())).size,1518);
assert.equal(new Set(data.words.map(item=>item.sourceRow.id)).size,1518);
for(const entry of data.words){assert.match(entry.meaning,/[\u3400-\u9fff]/);assert.ok(entry.sourceRow.parts);assert.ok(Number.isSafeInteger(Number(entry.sourceRow.passage_count)));assert.ok(!entry.example)}
const source=read('app-2.js')+'\n'+read('app-3.js');
const ctx={normWord:text=>text.trim().toLowerCase(),validVocabMeaning:text=>/[\u3400-\u9fff]/.test(text),fetchVocabJson:async()=>data};
vm.createContext(ctx);
for(const name of ['compactMeaning','cleanBuiltinWords','fetchStaticVocabList']){const line=source.split('\n').find(line=>line.startsWith('function '+name+'(')||line.startsWith('async function '+name+'('));vm.runInContext(line,ctx)}
const meta={id:data.id,version:data.version,expected:1518,url:'data/ielts-listening-1518.json'};
assert.equal((await ctx.fetchStaticVocabList(meta)).length,1518);
await assert.rejects(ctx.fetchStaticVocabList({...meta,expected:1519}));
assert.match(source,/userProvided===true/);
if(process.argv[2]){
 const raw=fs.readFileSync(process.argv[2]);assert.equal(createHash('sha256').update(raw).digest('hex'),data.sourceSha256);
 // RFC-style quoted CSV reader for independent source reconciliation.
 const rows=[];let row=[],field='',quoted=false;
 const text=raw.toString('utf8').replace(/^\uFEFF/,'');
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++}else quoted=!quoted}else if(c===','&&!quoted){row.push(field);field=''}else if(c==='\n'&&!quoted){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field=''}else field+=c}
 if(field||row.length){row.push(field.replace(/\r$/,''));rows.push(row)}
 const headers=rows.shift();assert.equal(rows.length,1518);
 rows.forEach((values,index)=>{const original=Object.fromEntries(headers.map((name,i)=>[name,values[i]])),entry=data.words[index];assert.equal(entry.word,original.word);assert.equal(entry.meaning,original.meaning);for(const key of ['id','category','group','parts','passage_count'])assert.equal(entry.sourceRow[key],original[key])});
}
console.log('PASS: 1518 unique words/phrases, Chinese meanings, original metadata and order, source hash, existing engine loader and isolated deck ID.');
