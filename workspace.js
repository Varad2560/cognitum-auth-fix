"use strict";

const repositories = {
  checkout: {
    name: "checkout-service",
    prompts: ["Why did Codex run tests?", "How do we handle refunds?", "What needs a review?"],
    records: [
      { id:"MEM-042", type:"memory", title:"Run tests before every commit", state:"Approved", when:"20 Nov 2026", from:"Claude Code · team-approved correction", copy:"Run the checkout-service test suite before making a commit. If the suite fails, stop and report the failure before committing.", terms:/test|commit|suite/, related:["ACT-108"] },
      { id:"MEM-051", type:"memory", title:"Keep refunds idempotent", state:"Approved", when:"24 Nov 2026", from:"Team review · accepted convention", copy:"Use the payment provider’s refund ID as the idempotency key before issuing a retry. If the same key was already logged, return the original result rather than creating another refund.", terms:/refund|idempoten|retr(?:y|ies)/ },
      { id:"MEM-019", type:"memory", title:"Resetting staging data", state:"Needs review", when:"10 Oct 2026", from:"Claude Code · older correction", copy:"The old staging reset instructions are no longer verified against the current environment. Ask a maintainer to reconfirm them before using them.", terms:/staging|reset/ },
      { id:"SKL-008", type:"skills", title:"Pre-commit verification", state:"Approved", when:"20 Nov 2026", from:"Team-approved skill", copy:"Run the test suite, check the changed paths and stop the commit if verification fails.", terms:/skill|verification|pre.commit/, related:["MEM-042"] },
      { id:"ACT-108", type:"activity", title:"Codex recalled the test rule", state:"Recalled", when:"27 Nov 2026 · 14:26", from:"Codex · invoice export", copy:"When fixing invoice export, Codex recalled the approved test rule and reported running the suite before committing.", terms:/codex|invoice|why did|recal|activit|recent|last/, related:["MEM-042"] },
      { id:"ACT-093", type:"activity", title:"Team approved the test rule", state:"Approved", when:"20 Nov 2026 · 10:03", from:"Claude Code · lesson approval", copy:"A correction from a Claude Code session was reviewed and approved for checkout-service. It became memory MEM-042.", terms:/approv/, related:["MEM-042"] }
    ]
  },
  design: {
    name:"design-system",
    prompts:["Which component rule was recalled?", "What did we decide about spacing?", "What needs a review?"],
    records:[
      { id:"MEM-113", type:"memory", title:"Use semantic spacing tokens", state:"Approved", when:"22 Nov 2026", from:"Cursor · team-approved correction", copy:"Use semantic spacing tokens from the shared theme for components. Avoid raw pixel values unless the design-system maintainers approve an exception.", terms:/spac|token|pixel|component/, related:["ACT-204"] },
      { id:"MEM-096", type:"memory", title:"Legacy icon export procedure", state:"Needs review", when:"8 Oct 2026", from:"Team review · older convention", copy:"The old icon export procedure references a version of the exporter the workspace no longer uses. A maintainer needs to verify a new procedure.", terms:/icon|export/ },
      { id:"SKL-021", type:"skills", title:"Check component accessibility", state:"Approved", when:"25 Nov 2026", from:"Team-approved skill", copy:"Before reviewing component changes, run the accessibility checks and verify keyboard focus is visible.", terms:/skill|accessib|focus|keyboard/ },
      { id:"ACT-204", type:"activity", title:"Cursor recalled the spacing rule", state:"Recalled", when:"28 Nov 2026 · 11:17", from:"Cursor · dialog layout", copy:"Cursor recalled the semantic spacing rule while adjusting a dialog layout, then used the spacing tokens instead of raw pixel values.", terms:/cursor|dialog|why did|recal|activit|recent|last/, related:["MEM-113"] }
    ]
  }
};

const tabs = {
  ask:{ title:"Ask" },
  memory:{ title:"Memory", description:"The approved decisions and corrections this repository can carry into a new session.", filters:["Approved","Needs review"] },
  skills:{ title:"Skills", description:"Reusable procedures approved for the agents working in this repository.", filters:["Approved","Needs review"] },
  activity:{ title:"Activity", description:"What was saved or recalled in a session, with the original record attached.", filters:["Recalled","Approved"] }
};

const $ = id => document.getElementById(id);
const make = (tag, cls, value) => {
  const node = document.createElement(tag);
  if(cls) node.className = cls;
  if(value !== undefined) node.textContent = value;
  return node;
};
const create = (repo, turns = []) => ({ id:Math.random().toString(36).slice(2), repo, turns });
let scope = "checkout";
let view = "ask";
let current = create(scope);
const threads = [
  create("checkout", ["Why did Codex run tests?"]),
  create("checkout", ["How do we handle refunds?"]),
  create("design", ["What did we decide about spacing?"])
];
const known = id => repositories[scope].records.find(item => item.id === id);
const repo = () => repositories[scope];

function resolve(raw){
  const q = raw.toLowerCase();
  const records = repo().records;
  const matching = records.filter(record => record.terms.test(q));
  const otherRepo = Object.keys(repositories).find(id => id !== scope && q.includes(repositories[id].name));
  const wantsAllReview = /^(?:what needs|what is|what's|which .+ needs).*(?:review|stale|fresh)|(?:(?:list|show).+(?:stale|review))/.test(q);
  const wantsAllSkills = /(?:which|what|list|show)(?: [\w-]+){0,4} skills?/.test(q);
  const rationale = /why|recall|recent|last|activit|which.*(?:codex|cursor)/.test(q);
  if (otherRepo || /(?:delete|remove|send|run the command|execute|update .+ now|write .+ code|weather|capital of|salary|budget)/.test(q)) {
    return { title:"That’s outside this view.", copy:"Ask Cognitum can inspect the selected repository’s approved memory, skills and recall history. This read-only preview can’t perform actions or use another repository’s information.", ids:[] };
  }
  if (wantsAllReview) {
    const stale = records.filter(r=>r.state==="Needs review");
    if(stale.length) return { title:"One record needs a fresh review.", copy:stale[0].copy, ids:stale.map(r=>r.id) };
  }
  if (wantsAllSkills) {
    const skills = records.filter(r=>r.type==="skills"&&r.state==="Approved");
    if(skills.length) return { title:"One approved skill in this repository.", copy:skills[0].copy, ids:skills.map(r=>r.id) };
  }
  if (rationale) {
    const event = matching.find(r=>r.type==="activity"&&r.state==="Recalled");
    const relevantContext = new RegExp(scope === "checkout" ? "test|commit|invoice|codex|recalled?|activit|recent|last" : "spac|token|cursor|dialog|recalled?|activit|recent|last");
    const supportedActor = scope === "checkout" ? !/cursor|gemini|claude/.test(q) : !/codex|gemini|claude/.test(q);
    const topicMismatch = /refund|deploy|security|icon|release|audit|secret/.test(q);
    if(event && relevantContext.test(q) && supportedActor && !topicMismatch) return { title:event.title+".", copy:event.copy, ids:[event.id,...event.related] };
  }
  const memory = matching.find(r=>r.type==="memory");
  if(memory && !rationale) return { title:memory.state==="Needs review" ? "This record isn’t current." : memory.title+".", copy:memory.copy, ids:[memory.id] };
  const skill = matching.find(r=>r.type==="skills");
  if(skill && !rationale) return { title:skill.title+".", copy:skill.copy, ids:[skill.id,...(skill.related??[])] };
  return { title:"No matching evidence in this repository.", copy:"The current sample records don’t support an answer to that question. Try a suggested question, or switch the repository scope above.", ids:[] };
}

function status(record) {
  const badge=make("span","status",record.state);
  badge.dataset.status=record.state;
  return badge;
}
function cite(id){
  const record=known(id);
  const node=make("button","cite",id+" · "+(record?.title??"Record"));
  node.type="button"; node.addEventListener("click",()=> showSource(id));
  return node;
}
function showSource(id){
  const record=known(id);
  if(!record) return;
  $("detail-id").textContent=record.id+" / "+repo().name;
  $("detail-title").textContent=record.title;
  $("detail-copy").textContent=record.copy;
  $("detail-status").textContent=record.state;
  $("detail-status").dataset.status=record.state;
  $("detail-meta").replaceChildren();
  [["Repository",repo().name],["Source",record.from],["Recorded",record.when]].forEach(([label,value])=>$("detail-meta").append(make("dt","",label),make("dd","",value)));
  $("detail-related").replaceChildren();
  if (record.related?.length) {
    $("detail-related").append(make("h3","","Related records"));
    record.related.forEach(ref=>$("detail-related").append(cite(ref)));
  }
  if(!$("source-dialog").open) $("source-dialog").showModal();
}
function renderThreads(){
  const list=$("thread-list");list.replaceChildren();
  const matching=threads.filter(t=>t.repo===scope);
  if(!matching.length) list.append(make("p","","No questions yet."));
  matching.slice(0,7).forEach(t=>{
    const button=make("button","thread"+(t.id===current.id&&view==="ask"?" active":""),t.turns[0]);
    button.type="button";button.title=t.turns[0];
    button.addEventListener("click",()=>{current=t;$("question").value="";switchView("ask");window.scrollTo(0,0);});
    list.append(button);
  });
}
function renderAsk(){
  const conversation=$("conversation");conversation.replaceChildren();
  $("ask-view").classList.toggle("landing",!current.turns.length);
  $("welcome").hidden=Boolean(current.turns.length);
  $("composer-scope").textContent=repo().name;
  current.turns.forEach(raw=>{
    const answer=resolve(raw);
    const turn=make("article","turn");
    const label=make("p","eyebrow","Cognitum");
    turn.append(make("p","user-question",raw),label,make("h2","answer-title",answer.title),make("p","answer-copy",answer.copy));
    if(answer.ids.length){
      const links=make("div","cites");links.setAttribute("aria-label","Sources");
      answer.ids.forEach(id=>links.append(cite(id)));turn.append(links);
    }
    conversation.append(turn);
  });
  const prompts=$("prompts");prompts.replaceChildren();
  if(!current.turns.length) repo().prompts.forEach(q=>{
    const button=make("button","",q);button.type="button";
    button.addEventListener("click",()=>ask(q));prompts.append(button);
  });
  prompts.hidden=Boolean(current.turns.length);
}
function renderRecords(){
  const definition=tabs[view];
  const byStatus=$("status-filter").value;
  const search=$("record-search").value.trim().toLowerCase();
  $("record-scope").textContent=repo().name;
  $("records-title").textContent=definition.title;
  $("records-desc").textContent=definition.description;
  const records=repo().records.filter(r=>r.type===view && (!byStatus||r.state===byStatus) && (!search||[r.id,r.title,r.copy,r.from].join(" ").toLowerCase().includes(search)));
  const list=$("record-list");list.replaceChildren();
  if (!records.length) list.append(make("p","empty","No records match those filters."));
  records.forEach(record=>{
    const row=make("button","record-row");row.type="button";
    const copy=make("span","");copy.append(make("strong","",record.title),make("small","",record.id+" · "+record.when));
    row.append(copy,status(record));row.addEventListener("click",()=>showSource(record.id));list.append(row);
  });
}
function switchView(next){
  view=next;
  document.documentElement.dataset.surface=view;
  document.querySelectorAll(".tab").forEach(button=>{
    const active=button.dataset.tab===view;
    button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));
  });
  $("view-name").textContent=tabs[view].title;
  $("ask-view").hidden=view!=="ask";
  $("records-view").hidden=view==="ask";
  if(view==="ask"){renderAsk();}else{
    $("status-filter").replaceChildren(new Option("All statuses",""),...tabs[view].filters.map(filter=>new Option(filter,filter)));
    $("record-search").value="";renderRecords();
  }
  mobileRail(false);renderThreads();
}
function ask(raw){
  const q=raw.trim();
  if(!q||current.turns.length>=30) return;
  if(!current.turns.length) threads.unshift(current);
  current.turns.push(q);
  $("question").value="";
  renderAsk();renderThreads();
  $("conversation").lastElementChild?.scrollIntoView({block:"start",behavior:"auto"});
}
function mobileRail(open){
  $("app-rail").classList.toggle("open",open);
  $("mobile-menu").setAttribute("aria-expanded",String(open));
}
$("scope").addEventListener("change",event=>{
  scope=event.target.value;current=create(scope);$("question").value="";
  switchView(view);window.scrollTo(0,0);
});
document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{switchView(button.dataset.tab);window.scrollTo(0,0);}));
$("new-question").addEventListener("click",()=>{current=create(scope);$("question").value="";switchView("ask");window.scrollTo(0,0);$("question").focus({preventScroll:true});});
$("ask-form").addEventListener("submit",event=>{event.preventDefault();ask($("question").value);});
$("question").addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey&&!event.isComposing){event.preventDefault();ask(event.target.value);}});
$("record-search").addEventListener("input",renderRecords);
$("status-filter").addEventListener("change",renderRecords);
$("mobile-menu").addEventListener("click",()=>mobileRail(!$("app-rail").classList.contains("open")));
document.addEventListener("keydown",event=>{if (event.key==="Escape"&&$("app-rail").classList.contains("open")) {mobileRail(false);$("mobile-menu").focus();}});
$("close-detail").addEventListener("click",()=>$("source-dialog").close());
$("source-dialog").addEventListener("click",event=>{if (event.target===$("source-dialog")) $("source-dialog").close();});
const params=new URLSearchParams(location.search);
if(params.get("embed")==="1") document.documentElement.classList.add("embedded");
if(params.get("embed")==="1" && params.get("crop")==="1") document.documentElement.classList.add("crop");
const initial=params.get("view");
if(initial==="conversation") {
  current=threads.find(t=>t.repo===scope&&t.turns[0]==="Why did Codex run tests?")??create(scope,["Why did Codex run tests?"]);
  switchView("ask");
}else{switchView(["memory","skills","activity"].includes(initial)?initial:"ask");}
