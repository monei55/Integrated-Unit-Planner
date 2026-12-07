import {narrative, generalNarrative, genres, history} from './learning-progressions.js';
const unique = a => [...new Set(a.filter(Boolean))];
const clean = s => String(s || '').replace(/^\s*[•-]\s*/, '').trim();
const text = x => typeof x === 'string' ? x : Array.isArray(x) ? x.map(text).join(' ') : x && typeof x === 'object' ? Object.values(x).map(text).join(' ') : '';
const skill = /source|evidence|findings|information|questions|perspectives/i;
const narrativeMap = [ [/purpose|audience|literary texts|text structures/i,[0,1,13,14,18,23,24]], [/vocab|language features|literary devices/i,[4,8,9,10,11,22,25]], [/sentence|tense|grammar|cohes|paragraph/i,[12,19,20,21,26]], [/spell|phonic|morphem/i,[26]], [/create written|write|written.*texts/i,[13,23,24,25,26]], [/read|view|comprehend|interpret/i,[0,1,2]], [/spoken|listen|interact/i,[12,23]] ];
function item(a,b,c,codes=[],integration=''){return {purpose:a,activity:b,evidence:c,standardCodes:unique(codes),integration,phase:'Guided practice'};}
export function generateSequence({weeks,rows,plan}) {
 const assessments=Object.values(plan.assessments?.byYear||{});
 const task=text(assessments.map(a=>[a.title,a.purpose,a.context,a.taskEvidence,a.components,a.draftTask]));
 const context=text([plan.setup?.title,plan.setup?.context,plan.integration?.bigIdea,plan.integration?.authenticContext,plan.sequence?.know,plan.sequence?.understand,plan.sequence?.do,plan.sequence?.teachingPriorities]);
 const subjects=unique(weeks.flatMap(w=>w.lessons.map(l=>l.subject))); const queues={}; const gaps=[];
 const historical=rows.some(r=>/HASS|History/i.test(r.subject)&&history.some(h=>h[0].test(r.text||''))) || /historical fiction|historical event/i.test(task+' '+context);
 for(const subject of subjects){
  const rs=rows.filter(r=>r.subject===subject), count=weeks.flatMap(w=>w.lessons).filter(l=>l.subject===subject).length;
  const english=/^English$/i.test(subject), hass=/HASS|History/i.test(subject);
  const story=english&&/narrativ|short stor|historical fiction|story writing/i.test(task+' '+context);
  const genre=story?(historical?narrative:generalNarrative):english&&/persuasive/i.test(task+' '+context)?genres.persuasive:english&&/informative/i.test(task+' '+context)?genres.informative:null;
  const integration=subjects.length>1&&historical&&story?'Use historical sources and period vocabulary to support authentic narrative details.':'';
  let bank=[], final=[];
  if(genre){
   bank=genre.map(([a,b,c],i)=>item(a,b,c,story?rs.filter(r=>narrativeMap.some(([re,indices])=>indices.includes(i)&&re.test(r.text||''))).map(r=>r.code):[],integration));
   if(story){
    bank.splice(12,0,item('Rehearse a scene orally','In pairs, orally retell a scene from a character’s viewpoint; listen and ask a clarifying question before revising the retell.','Observe a coherent oral retell and response to a partner.',rs.filter(r=>/spoken|listen|interact/i.test(r.text)).map(r=>r.code),integration));
    final=['Select details and plan the story','Draft an engaging opening','Develop setting and characters','Introduce the complication','Build tension','Draft the climax','Resolve the conflict','Revise structure and language','Proofread the story','Finalise and publish'];
   }
  } else if(hass&&historical){
   bank=history.flatMap(([re,a,b,c])=>{const matched=rs.filter(r=>re.test(r.text||''));return matched.length?[item(a,b,c,matched.map(r=>r.code),'Use the historical findings as background for English writing.')]:[]});
   const inquiry=rs.filter(r=>skill.test(r.text||'')&&!history.some(h=>h[0].test(r.text||'')));
   if(inquiry.length) bank.unshift(item('Investigate historical sources','Compare a primary and secondary source; record origin, purpose and viewpoint; develop an inquiry question and select relevant evidence.','Collect a source comparison and an answer supported by evidence.',inquiry.filter(r=>!/propose|actions|responses/i.test(r.text)).map(r=>r.code)));
   // Preserve one content focus per lesson; source skills recur in historical investigations.
   final=['Independently investigate and communicate historical findings'];
  }
  if(!bank.length){
   const priorities=(plan.sequence?.teachingPriorities||[]).filter(p=>p.subject===subject).map(p=>clean(p.focus));
   bank=priorities.map(a=>item(a,'Teacher review: specify a worked example and a manageable practice task.','Teacher review: specify observable evidence.'));
  }
  if(!bank.length) bank=[item('Teacher review required','No matching progression or teaching priority is available.','Specify a check aligned to the selected curriculum.')];
  const reserve=final.length?Math.min(final.length,Math.max(0,count-Math.min(bank.length,count))):0;
  const capacity=count-reserve;
  // Keep prerequisites in order. If time is short, flag omitted content rather than merging demands.
  const selected=bank.length>capacity?bank.filter((_,i)=>Math.floor(i*capacity/bank.length)!==Math.floor((i-1)*capacity/bank.length)).slice(0,capacity):bank;
  const queue=selected.map((x,i)=>({...x,phase:i<2?'Explicit teaching':i>=selected.length-3?'Independent application':'Guided practice'}));
  while(queue.length<capacity){const x=bank[Math.min(bank.length-1,queue.length-selected.length)];queue.push({...x,purpose:'Consolidate: '+x.purpose,activity:'Apply the skill to a different example: '+x.activity,phase:'Independent application'});}
  for(let i=0;i<reserve;i++){const a=final[Math.floor(i*final.length/reserve)];queue.push({...item(a,'Complete this stage independently during allocated class time, following the agreed assessment conditions.','Retain the student’s own work against the relevant assessment criteria.',[],integration),phase:'Assessment'});}
  queues[subject]=queue;
 }
 const result=weeks.map(w=>({...w,lessons:w.lessons.map(l=>({...l,...queues[l.subject].shift()}))}));
 const covered=new Set(result.flatMap(w=>w.lessons.flatMap(l=>l.standardCodes||[])));for(const r of rows)if(!r.code||!covered.has(r.code))gaps.push(`${r.grade||''} ${r.subject}: ${r.text}`);
 return {weeks:result,gaps};
}
