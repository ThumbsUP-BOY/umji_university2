
import vm from "node:vm";import fs from "node:fs";import assert from "node:assert/strict";
const nodes=new Map(),docEvents={};
function el(id){if(!nodes.has(id))nodes.set(id,{innerHTML:"",textContent:"",style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},listeners:{},open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(n,fn){this.listeners[n]=fn}});return nodes.get(id)}
const storage=new Map();let doc={body:{dataset:{}},documentElement:{dataset:{},style:{values:{},setProperty(k,v){this.values[k]=v}}},hidden:false,getElementById:el,querySelector(q){if(q==="#lecture-video"||q==="#play-rate"||q==="#timer"||q==="#leave-count")return null;return el(q.replace(/^#/,""))},querySelectorAll(){return[]},addEventListener(n,fn){docEvents[n]=fn}};
const c={console,document:doc,sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},FormData:class{constructor(x){this.x=x.values||{}}get(k){return this.x[k]??null}},URL,Date,Math};c.window=c;c.scrollTo=()=>{};vm.createContext(c);
const run=code=>vm.runInContext(code,c);
run(fs.readFileSync("data.js","utf8"));run(fs.readFileSync("app.js","utf8"));
const tests=[];function check(n,fn){fn();tests.push(n);}
function click(action,id=""){docEvents.click({target:{closest:()=>({dataset:{action,id},disabled:false})},preventDefault(){}})}
async function submit(values){const f=el("modal-form").listeners.submit;assert(f);await f({preventDefault(){},target:{values}})}
check("Login form and sample accounts",()=>assert.match(el("app").innerHTML,/login-form/));
for(const [id,pwd,role] of [["20270001","student123","student"],["P2027001","prof123","professor"],["admin","admin123","admin"]]){
 run("sessionLogin("+JSON.stringify(id)+","+JSON.stringify(pwd)+")");
 check(role+" login",()=>assert.equal(run("u().role"),role));
 const pages=run("navs[u().role].map(x=>x[0])");
 for(const p of pages)check(role+" page "+p,()=>{run("setPage("+JSON.stringify(p)+")");assert.match(el("app").innerHTML,/<h1>/)});
 if(role!=="admin"){run("openCourse('ENG101')");for(const tab of ["weeks","syllabus","assignments","exams","attendance","grades","notices","qna"])check(role+" course "+tab,()=>{run("state.tab="+JSON.stringify(tab)+";render()");assert.match(el("app").innerHTML,/ENG101/)})}
}
run("sessionLogin('20270001','student123');setPage('enroll')");click("enroll","HUM101");await submit({});
check("new enrollment request",()=>assert.equal(run("db().enrollments.find(x=>x.course==='HUM101'&&x.user==='20270001').status"),"pending"));
run("sessionLogin('admin','admin123');setPage('approvals')");click("approve",run("db().enrollments.find(x=>x.course==='HUM101'&&x.user==='20270001').id"));
check("admin approval",()=>assert.equal(run("approved('20270001','HUM101')"),true));
run("sessionLogin('20270001','student123');openCourse('ENG101');state.tab='assignments';render()");click("assignment","ENG101|A01");await submit({body:"테스트 제출"});
check("assignment submission",()=>assert.equal(run("subFor('20270001','A01').body"),"테스트 제출"));
run("sessionLogin('P2027001','prof123');openCourse('ENG101')");click("grade-sub",run("subFor('20270001','A01').id"));await submit({raw:95,feedback:"좋습니다"});
check("assignment grade",()=>assert.equal(run("subFor('20270001','A01').score"),95));
run("sessionLogin('20270001','student123');openCourse('ENG101');state.tab='video';state.week=4;render()");
check("bundled lecture video",()=>assert.match(el("app").innerHTML,/assets\/lecture-demo\.mp4/));
check("watch segment union",()=>assert.equal(JSON.stringify(run("mergeSegments([[0,2],[5,7]],1,6)")),JSON.stringify([[0,7]])));
click("start-quiz","ENG101|Q01");await submit({});
check("quiz started",()=>assert.equal(run("state.exam.quiz.id"),"Q01"));
run("state.exam.answers={q1:'2x',q2:'0',q3:'3'};finishExam()");
check("quiz auto grading",()=>assert.equal(run("db().attempts.at(-1).score"),100));
run("sessionLogin('P2027001','prof123');openCourse('ENG101')");click("gen-code","ENG101|3");
const code=run("db().codes['ENG101|3']");run("sessionLogin('20270001','student123');openCourse('ENG101')");click("enter-code","ENG101|3");await submit({code});
check("attendance code",()=>assert.equal(run("db().attendance['20270001|ENG101|3']"),"present"));
run("sessionLogin('P2027001','prof123');openCourse('ENG101')");click("set-grade","ENG101|20270001");await submit({percent:96});check("grade draft",()=>assert.equal(run("db().grades.find(g=>g.user==='20270001'&&g.course==='ENG101').published"),false));
click("publish-grade","ENG101|20270001");check("grade release",()=>assert.equal(run("db().grades.find(g=>g.user==='20270001'&&g.course==='ENG101').published"),true));
check("text size controls render",()=>assert.match(el("app").innerHTML,/font-controls/));
check("anonymous person-shaped profile avatar",()=>{assert.match(el("app").innerHTML,/class="avatar-head"/);assert.match(el("app").innerHTML,/class="avatar-body"/);assert.doesNotMatch(el("app").innerHTML,/<div class="avatar">[^<]+<\/div>/)});
check("text controls are in the floating panel outside header",()=>{let html=el("app").innerHTML;assert(html.indexOf('class="floating-font"')>html.indexOf("</main>"));assert(html.indexOf('class="font-controls"')>html.indexOf('class="floating-font"'))});
check("single settings trigger is next to logout with all three actions",()=>{let h=el("app").innerHTML;let top=h.slice(h.indexOf('class="top-tools"'),h.indexOf("</header>"));assert(top.indexOf('data-action="logout"')<top.indexOf('class="settings-menu"'));for(let act of ["language","theme","set-palette"])assert(top.includes('data-action="'+act+'"'));assert.match(top,/class="settings-gear"/)});
check("settings open state updates accessibility attribute",()=>{let active=false,expanded="";const menu={classList:{toggle(k,v){assert.equal(k,"is-open");active=v}},querySelector(){return{setAttribute(k,v){assert.equal(k,"aria-expanded");expanded=v}}}};c.stagedMenu=menu;run("setSettingsOpen(stagedMenu,true)");assert(active);assert.equal(expanded,"true");run("setSettingsOpen(stagedMenu,false)");assert(!active);assert.equal(expanded,"false")});
check("light mode renders a moon icon without visible text",()=>{assert.equal(run("state.theme"),"light");assert.match(el("app").innerHTML,/class="mode-icon mode-moon"/);assert.match(el("app").innerHTML,/class="mode-toggle"/)});
click("theme");
check("dark mode applies and switches to sun icon",()=>{assert.equal(run("state.theme"),"dark");assert.equal(doc.body.dataset.theme,"dark");assert.match(run("modeIcon()"),/mode-sun/);assert.equal(storage.get("umji-theme"),"dark")});
click("theme");
check("light mode restored",()=>{assert.equal(doc.body.dataset.theme,"light");assert.match(run("modeIcon()"),/mode-moon/)});
check("settings palette offers three visible color swatches",()=>{let h=el("app").innerHTML;assert.match(h,/class="settings-swatches"/);assert.match(h,/class="palette-swatch/);for(let id of ["blue","green","crimson"])assert(h.includes('data-id="'+id+'"'));assert(!h.includes('class="theme-select"'))});
const selectPalette=value=>click("set-palette",value);
selectPalette("green");
check("green palette persists and updates CSS state",()=>{assert.equal(run("state.palette"),"green");assert.equal(storage.get("umji-palette"),"green");assert.equal(doc.documentElement.dataset.palette,"green")});
selectPalette("crimson");
check("crimson palette can be selected",()=>assert.equal(doc.documentElement.dataset.palette,"crimson"));
selectPalette("blue");
check("original royal blue can be restored",()=>assert.equal(doc.documentElement.dataset.palette,"blue"));
check("floating text controls have fixed bottom-right white panel",()=>{let css=fs.readFileSync("style.css","utf8");assert.match(css,/\.floating-font\{position:fixed;right:24px;bottom:24px;z-index:100;background:#fff/);assert.match(css,/\.floating-font \.font-controls\{display:flex;width:128px;height:34px/)});
click("font-size","10");
check("text size increases and remembers setting",()=>{assert.equal(run("state.fontSize"),110);assert.equal(storage.get("umji-font-size"),"110");assert.equal(doc.documentElement.style.values["--font-scale"],"1.1")});
click("font-size","10");click("font-size","10");click("font-size","10");
check("text size upper bound",()=>assert.equal(run("state.fontSize"),130));
click("font-size","reset");
check("text size resets",()=>assert.equal(run("state.fontSize"),100));
click("font-size","-10");click("font-size","-10");
check("text size lower bound",()=>assert.equal(run("state.fontSize"),90));
click("font-size","reset");
check("session data persisted",()=>assert(storage.has("umji-lms-demo-v3")));
console.log("PASS: "+tests.length+" checks\n"+tests.join("\n"));


