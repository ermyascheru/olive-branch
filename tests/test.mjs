import {chromium} from 'playwright-core'
import {preview} from 'vite'
process.env.INQUIRY_FILE='tests/test-inquiries.ndjson'
const server=await preview({root:"frontend",preview:{port:4389,strictPort:true}})
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({reducedMotion:'reduce'})
for(const width of [1440,320,768]){
await p.setViewportSize({width,height:900})
for(const path of ['/','/about','/work','/services','/vision','/contact']){
await p.goto('http://localhost:4389'+path)
await p.waitForSelector('main')
await p.evaluate(()=>document.fonts.ready)
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log('overflow',width,path)
if(path==='/'){await p.waitForSelector('.hero');await p.screenshot({path:"tests/"+width+'.png'})}
if(path==='/work'){if(await p.locator('.grid a').count()!==5)throw Error('Portfolio count');await p.getByText('Photography',{exact:true}).first().click();console.log(await p.locator('.grid a').count())}
}}
for(const [key,val] of Object.entries({name:'Test',email:'test@example.org',message:'Test'}))await p.fill('[name='+key+']',val)
await p.selectOption('select',{index:1});await p.click('form button');await p.waitForTimeout(300);console.log(await p.innerText('[role=status]'))
await b.close();server.httpServer.close();process.exit()
