const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{},console,Math:Object.create(Math)};vm.createContext(context);vm.runInContext(fs.readFileSync('questions.js','utf8'),context);
const bank=context.window.QUESTION_BANK;let count=0;
function validate(q){assert(q.options.length>=2);assert.equal(new Set(q.options).size,q.options.length,q.id);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);count++;}
bank.filter(q=>!q.generate).forEach(validate);
for(const q of bank.filter(q=>q.generate))for(let i=0;i<5000;i++)validate(q.generate());
for(let a=0;a<5;a++)for(let b=0;b<4;b++){let seq=[(a+.01)/5,(b+.01)/4];context.Math.random=()=>seq.length?seq.shift():.4;const q=bank.find(q=>q.id==='gen-gust').generate();validate(q);const m=q.q.match(/250(\d+)G(\d+)KT/);assert.equal(q.options[q.answer],(Number(m[2])-Number(m[1]))+' kt');}
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<5;c++){let seq=[(a+.01)/4,(b+.01)/4,(c+.01)/5];context.Math.random=()=>seq.length?seq.shift():.4;const q=bank.find(q=>q.id==='gen-cloudbase').generate();validate(q);const expected=[5,7.5,10,12.5][a]/2.5*1000+[400,600,800,1000,1200][c];assert.equal(Number(q.options[q.answer].replace(/[^\d]/g,'')),expected);}
for(let a=0;a<3;a++)for(let b=0;b<5;b++){let seq=[(a+.01)/3,(b+.01)/5];context.Math.random=()=>seq.length?seq.shift():.4;const q=bank.find(q=>q.id==='gen-bc-label').generate();validate(q);assert.equal(q.options[q.answer],([20,30,40,50,60][b]*100).toLocaleString()+' ft MSL');}
const html=fs.readFileSync('index.html','utf8');for(const privateText of ['我们的飞行日志','First fly-out date','Seattle or Los Angeles','我的私人常见错误','PIC privilege'])assert(!html.includes(privateText));
console.log(`PASS: ${count} question instances; exhaustive 115 dynamic parameter combinations, 15000 randomized cases, 17 static questions, privacy content check.`);
