import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {readFile} from 'node:fs/promises'
const origin='https://test.example'
const file='tests/backend-test.ndjson'
const url='http://127.0.0.1:14581'
const child=spawn(process.execPath,['backend/server.mjs'],{env:{...process.env,PORT:'14581',FRONTEND_URL:origin,INQUIRY_FILE:file},stdio:'inherit'})
try{
await new Promise(r=>setTimeout(r,1000))
assert.equal(await (await fetch(url+'/health')).text(),'ok')
const send=(method,body,site=origin)=>fetch(url+'/api/inquiries',{method,headers:{origin:site,'Content-Type':'application/json'},body:JSON.stringify(body)})
assert.equal((await send('OPTIONS')).headers.get('access-control-allow-origin'),origin)
assert.equal((await send('POST',{},'https://other.example')).status,403)
assert.equal((await send('POST',{})).status,400)
const data={name:'Test',email:'test@example.org',message:String(Date.now()),service:'Test'}
assert.equal((await send('POST',data)).status,201)
assert.equal(JSON.parse((await readFile(file,'utf8')).trim().split('\n').at(-1)).data.message,data.message)
console.log('Backend checks passed')
}finally{child.kill()}
