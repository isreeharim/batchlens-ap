const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
const p=await browser.newPage({viewport:{width:1280,height:940}});
let errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('docs/index.html')).href);
const txt=id=>p.locator('#'+id).innerText();
assert.equal(await txt('pending'),'4');assert.equal(await txt('value'),'$6,541.00');
await p.screenshot({path:'preview.png',fullPage:true});
await p.setViewportSize({width:375,height:780});
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=375));
await p.locator('tbody select').first().selectOption('Hold');assert.equal(await txt('pending'),'3');
await p.selectOption('#filter','Hold');assert.equal(await p.locator('tbody tr').count(),1);
let upload=(id,s)=>p.setInputFiles('#'+id,{name:'test.csv',mimeType:'text/csv',buffer:Buffer.from(s)});
await p.click('#open');await upload('batch','Vendor,Invoice,Amount\nabc,id,1.999');await p.click('#run');await p.waitForSelector('#err:not(:empty)');
assert.equal(await txt('pending'),'3');
await upload('batch','Vendor,Invoice,Amount\r\n"=ACME, Inc",XYZ-01,"1,222.89"');await upload('paid','Vendor,Invoice,Amount\n"=ACME, Inc",xyz1,1222.89');
await p.click('#run');await p.waitForSelector('dialog',{state:'hidden'});assert.equal(await txt('pending'),'1');
let dl=p.waitForEvent('download');await p.click('#export');let file=fs.readFileSync(await (await dl).path(),'utf8');assert(file.includes("'=ACME"));assert(file.includes('ID variation'));
let n=await p.evaluate(()=>{let a=parse('Vendor,Invoice,Amount\n'+'X,A,1.23\n'.repeat(25000));load(a,a,'INR','test');return [data.length,$('pending').textContent,document.querySelectorAll('tbody tr').length]});
assert.deepEqual(n,[25000,'25000',25]);assert.deepEqual(errors,[]);console.log('PASS demo, mobile, decisions, invalid input, quoted CSV, history, formula guard, 50k records, pagination');
}finally{await browser.close()}
})()
