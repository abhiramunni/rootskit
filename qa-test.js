const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/rootskit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// seed stats: 11 people, 4 gens, 10 living, 3 stories
ok($('statPeople').textContent==='11','people '+$('statPeople').textContent);
ok($('statGens').textContent==='4','gens');
ok($('statLiving').textContent==='10','living');
ok($('statStories').textContent==='3','stories');
ok(d.querySelectorAll('.person').length===11,'cards');
ok(d.querySelectorAll('.gen-col').length===4,'gen cols');
// gen1 has raman+lakshmi, gen4 aarav only
const cols=d.querySelectorAll('.gen-col');
ok(cols[0].querySelectorAll('.person').length===2,'gen1 2');
ok(cols[3].textContent.includes('Aarav'),'gen4 aarav');
ok(cols[1].querySelectorAll('.person').length===4,'gen2 4 incl married-in');
ok(cols[2].querySelectorAll('.person').length===4,'gen3 4 incl divya');
ok(cols[3].querySelectorAll('.person').length===1,'gen4 1');
ok($('treeNote').textContent.includes('Lakshmi Amma'),'oldest living');
// relationships
function rel(a,b){$('relA').value=a;$('relB').value=b;$('relBtn').click();return $('relBig').textContent;}
ok(rel('arun','kavya').includes('first cousin')&&!rel('arun','kavya').includes('removed'),'arun-kavya first cousins: '+rel('arun','kavya'));
ok(rel('arun','meera').includes('brother'),'siblings');
ok(rel('raman','arun').includes('grandfather'),'grandfather');
ok(rel('arun','raman').includes('grandson'),'grandson');
ok(rel('priya','arun').includes('aunt'),'aunt');
ok(rel('arun','priya').includes('nephew'),'nephew');
ok(rel('aarav','kavya').includes('first cousin once removed'),'once removed: '+rel('aarav','kavya'));
ok(rel('suresh','anita').includes('husband'),'spouse');
ok(rel('lakshmi','aarav').includes('great-grandmother'),'great-grandmother');
ok(rel('anita','kavya').includes('No blood link'),'no link anita-kavya');
ok(rel('arun','arun').includes('same person'),'same');
ok($('relPath').textContent.length>10,'path text');
// swap
$('relA').value='priya';$('relB').value='arun';$('relSwap').click();
ok($('relA').value==='arun'&&$('relBig').textContent.includes('nephew'),'swap');
// birthdays: 5, sorted, turning sane
const bdays=d.querySelectorAll('.bday');
ok(bdays.length===5,'5 bdays');
ok(!$('bdayList').textContent.includes('Raman'),'dead excluded from bdays');
// search dims non-matches
$('searchInput').value='kavya';fire($('searchInput'));
ok(d.querySelectorAll('.person.dim').length===10,'search dims 10');
$('searchInput').value='';fire($('searchInput'));
ok(d.querySelectorAll('.person.dim').length===0,'search clear');
// drawer
d.querySelector('[data-person="arun"]').click();
ok($('drawerWrap').classList.contains('show'),'drawer open');
ok($('drawerBody').textContent.includes('Suresh Nair'),'drawer parents');
ok($('drawerBody').textContent.includes('Aarav Arun'),'drawer child');
ok($('drawerBody').textContent.includes('Meera Suresh'),'drawer sibling');
$('drawerClose').click();
ok(!$('drawerWrap').classList.contains('show'),'drawer close');
// checklist
const cb=d.querySelector('[data-check="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkRingText').textContent==='1/8','check 1/8');
// add story
$('storyTitle').value='Test story';$('storyWho').value='Meera';$('storyText').value='Something happened.';
$('storyForm').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
ok($('statStories').textContent==='4','story added');
ok($('storyList').textContent.includes('Test story'),'story listed');
// add person as child of kavya -> gen4, parents auto both? kavya no partner so 1 parent
$('addName').value='Nila Kavya';$('addGender').value='f';$('addBorn').value='2024-01-15';$('addPlace').value='Kochi';$('addParent').value='kavya';
$('addForm').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
ok($('statPeople').textContent==='12','person added');
ok($('addMsg').textContent.includes('generation 4'),'nila gen4: '+$('addMsg').textContent);
// add person child of arun -> parents arun+divya auto
$('addName').value='Second Child';$('addParent').value='arun';
$('addForm').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
ok($('statPeople').textContent==='13','second added');
// empty name rejected
$('addName').value='';
$('addForm').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
ok($('statPeople').textContent==='13','empty rejected');
// quiz: answer all correctly (a indexes 0,1,2,1,0,2)
const answers=[0,1,2,1,0,2];
answers.forEach((a,i)=>{
  d.querySelectorAll('[data-opt]')[a].click();
  if(i<5)$('quizNext').click();
});
ok($('quizMeta').textContent.includes('Score 6 / 6'),'quiz 6/6: '+$('quizMeta').textContent);
ok($('quizRestart').style.display!=='none','quiz restart shown');
$('quizRestart').click();
ok($('quizMeta').textContent.includes('Question 1'),'quiz restart');
// remove samples keeps user people (2 added) + user story
$('removeSamples').click();
ok($('statPeople').textContent==='2','samples removed keeps user: '+$('statPeople').textContent);
ok($('statStories').textContent==='1','user story kept');
ok($('tree').textContent.includes('Nila Kavya'),'nila stayed');
// erase two-tap
$('eraseBtn').click();
ok($('statPeople').textContent==='2','erase armed only');
$('eraseBtn').click();
ok($('statPeople').textContent==='0','erased');
ok($('tree').textContent.includes('empty'),'empty tree note');
// guides 6, no emoji check rough
ok(d.querySelectorAll('.guide').length===6,'6 guides');
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no pictographic emoji');
ok(errors.length===0,'no js errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');
process.exit(fail?1:0);
