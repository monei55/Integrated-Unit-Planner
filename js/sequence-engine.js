import {narrative, genres} from './learning-progressions.js';
const clean = s => String(s || '').replace(/^\s*[•-]\s*/, '').trim();
const unique = a => [...new Set(a.filter(Boolean))];
const short = s => clean(s).replace(/^(students|they)\s+/i,'').replace(/\.$/,'');
function curriculumItem(r) {
 const focus = short(r.text); const year = r.grade || '';
 return [`${year ? year+': ' : ''}${focus}`, `Unpack the selected learning: ${focus}. Examine a relevant source or worked example; jointly construct a response, then practise independently.`, `Collect a response demonstrating ${focus}; check accuracy and the required cognitive demand.`, [r.code].filter(Boolean)];
}
function historyItem(r) {
 const t = r.text || ''; let item;
 if (/first British colony/i.test(t)) item=['Investigate the first British colony','Sequence events leading to 1788; examine sources about British reasons for establishing the colony.','Describe the events and causes using source evidence.'];
 else if (/effects of colonisation/i.test(t)) item=['Examine impacts of colonisation','Compare sources about effects on First Nations peoples, settlers and environments; distinguish immediate and longer-term effects.','Describe effects on people and environments with examples.'];
 else if (/colonies.*after 1800/i.test(t)) item=['Investigate colonial expansion after 1800','Compare reasons for establishing two later colonies using timelines and sources.','Explain causes of colonial expansion.'];
 else if (/significant individuals or groups/i.test(t)) item=['Investigate contributions to colonial development','Compare the roles of individuals or groups and trace the impacts of their contributions.','Explain a role and its impact using evidence.'];
 else if (/Federation.*democracy/i.test(t)) item=['Investigate Federation and citizenship','Sequence events leading to Federation; examine significant people and ideas, including exclusions from citizenship.','Explain how people, events and ideas contributed to Federation.'];
 else if (/levels of government/i.test(t)) item=['Explore Australian government and democratic values','Sort responsibilities across local, state and federal government; discuss institutions and democratic values through scenarios.','Explain responsibilities and a democratic value using examples.'];
 else if (/migration.*since Federation/i.test(t)) item=['Investigate migration since Federation','Compare migration accounts from different periods; identify reasons for migration and effects on people and society.','Explain causes and effects using evidence.'];
 return item ? [item[0],item[1],item[2],[r.code].filter(Boolean)] : curriculumItem(r);
}
export function generateSequence({weeks, rows, plan}) {
 const assessments=Object.values(plan.assessments?.byYear || {}); const task=assessments.map(a=>[a.purpose,a.context,a.taskEvidence,...(a.components||[]).map(c=>c.questionText)].join(' ')).join(' ');
 const subjects=unique(weeks.flatMap(w=>w.lessons.map(l=>l.subject))); const queues={}; const gaps=[];
 for(const subject of subjects){
  const rs=rows.filter(r=>r.subject===subject); const priorities=(plan.sequence?.teachingPriorities||[]).filter(p=>p.subject===subject).map(p=>clean(p.focus));
  const count=weeks.flatMap(w=>w.lessons).filter(l=>l.subject===subject).length;
  const english=/^English$/i.test(subject), hass=/HASS|History/i.test(subject), historical=hass&&rs.some(r=>/coloni|Federation|migration|historical/i.test(r.text));
  const story=english&&/narrative|short stor|historical fiction/i.test(task+' '+priorities.join(' '));
  const genre=story?narrative:english&&/persuasive/i.test(task)?genres.persuasive:english&&/informative/i.test(task)?genres.informative:null;
  const reserve=task.trim()&&count>=4?Math.max(1,Math.floor(count/4)):0, capacity=count-reserve;
  let items=genre?genre.map(x=>[...x,[]]):rs.map(historical?historyItem:curriculumItem);
  if(historical) items.sort((a,b)=>{const rank=x=>{const i=['first British','impacts','expansion','contributions','Federation','government','migration'].findIndex(k=>x[0].includes(k));return i<0?8:i;};return rank(a)-rank(b);});
  if(genre){ // Explicitly retain curriculum demands; do not claim coverage merely from a keyword match.
   items.push(...rs.map(curriculumItem));
  }
  if(!items.length) items=priorities.map(p=>[p,`Model and practise: ${p}`,`Collect an independent example of ${p}`,[]]);
  const queue=[];
  for(let i=0;i<capacity;i++){
   const start=Math.floor(i*items.length/capacity), end=Math.floor((i+1)*items.length/capacity);
   const group=items.slice(start,end);
   if(!group.length){const x=items[Math.min(start,items.length-1)]; if(x) group.push([`Apply ${x[0].toLowerCase()} to a new example`, `Retrieve prior learning; independently apply it to a different unit example. ${x[1]}`,x[2],x[3]]);}
   if(!group.length) group.push(['Specify a curriculum focus','Select a relevant achievement standard and teaching priority.','Teacher to specify evidence.',[]]);
   queue.push({purpose:group.map(x=>x[0]).join('; '),activity:group.map(x=>'• '+x[1]).join('\n'),evidence:group.map(x=>x[2]).join('\n'),standardCodes:unique(group.flatMap(x=>x[3])),phase:i<capacity/3?'Explicit teaching':i<capacity*2/3?'Guided practice':'Independent application',integration:subjects.length>1?(story?'Use knowledge and sources from the integrated learning areas as the narrative context.':`Connect ${subject} learning to relevant unit content without duplicating assessment.`):''});
  }
  const steps=story?['Select historical details and plan the story','Draft the opening','Develop setting and characters','Introduce the complication','Build tension','Draft the climax','Resolve the conflict','Revise structure and language','Proofread the story','Finalise and publish']:historical?['Independently research and record historical evidence','Independently present historical descriptions and explanations']:['Independently complete the planned assessment','Review and finalise assessment evidence'];
  for(let i=0;i<reserve;i++){const group=steps.slice(Math.floor(i*steps.length/reserve),Math.max(Math.floor(i*steps.length/reserve)+1,Math.floor((i+1)*steps.length/reserve))); const focus=group.join('; ');queue.push({purpose:focus,activity:`• ${focus} under the agreed assessment conditions.`,evidence:'Retain independent work and assess against the mapped year-level criteria.',phase:'Assessment',integration:'',standardCodes:[]});}
  queues[subject]=queue;
 }
 const result=weeks.map(w=>({...w,lessons:w.lessons.map(l=>({...l,...queues[l.subject].shift()}))}));
 const covered=new Set(result.flatMap(w=>w.lessons.flatMap(l=>l.standardCodes||[]))); for(const r of rows) if(!covered.has(r.code)) gaps.push(`${r.grade||''} ${r.subject}: ${r.text}`);
 return {weeks:result,gaps};
}
