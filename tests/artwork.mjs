import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome'})
let failed=false
for(const width of [1440,390]){
const page=await browser.newPage({viewport:{width,height:850}})
await page.goto('http://localhost:4287/')
for(const name of ['hero','slate','desk']){
if(name!=='hero')await page.evaluate(n=>document.querySelector('.'+n).parentElement.scrollIntoView({block:'center'}),name)
await page.waitForSelector("."+name+".entered")
const sliding=await page.evaluate(n=>document.querySelector("."+n).getAnimations().some(a=>a.playState==="running"),name)
console.log("sliding",sliding);failed||=!sliding
await page.waitForTimeout(1500)
const ok=await page.evaluate(n=>{
const img=document.querySelector('.'+n),r=img.getBoundingClientRect()
return img.naturalWidth>0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(img).opacity==='1'&&img.classList.contains('entered')
},name)
console.log(width,name,ok);failed||=!ok
}}
await browser.close()
process.exitCode=failed?1:0


