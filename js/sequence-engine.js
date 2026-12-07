import {narrative,generalNarrative,earlyNarrative,persuasive,informative,reading,language,oral,poetry,adaptEnglish,hassContent,inquiry,englishDetail,englishExpectations,hassDetail,mathematicsRules,scienceRules,hpeRules,technologiesRules,artsRules} from './learning-progressions.js';
const text=x=>typeof x==='string'?x:Array.isArray(x)?x.map(text).join(' '):x&&typeof x==='object'?Object.values(x).map(text).join(' '):'';
const uniq=a=>[...new Set(a.filter(Boolean))];
const item=(purpose,activity,evidence,standardCodes=[])=>({purpose,activity,evidence,standardCodes,phase:'Explicit teaching',integration:''});
const asItems=a=>a.map(x=>Array.isArray(x)?item(...x):item(x.purpose,x.activity,x.evidence,x.standardCodes));
const links=[[/story|character|setting|plot|narrative|opening|problem|climax|ending/i,/characters|stories|literary texts|narrat|events/i],[/paragraph|structure|organis|sequence|connect|link/i,/structure|paragraph|organis|sequence|link/i],[/sentence|tense|punctuation|dialogue/i,/sentence|tense|punctuation|grammar/i],[/vocab|word choice|simile|metaphor|personification|imagery|literary|sound device/i,/vocab|literary devices|language features/i],[/spell|meaningful parts|decode/i,/spell|phonic|morphem|unfamiliar words/i],[/read|infer|summari|text purpose|explicit information|visualise/i,/read|view|comprehend|meaning/i],[/oral|spoken|listen|voice|presentation|rehearse/i,/spoken|listen|interact|voice/i],[/draft|write|construct|compose/i,/create written|write|written.*texts/i]];
function mapEnglish(x,rs){return {...x,standardCodes:uniq(rs.filter(r=>links.some(([a,b])=>a.test(x.purpose)&&b.test(r.text))).map(r=>r.code))};}
function spread(bank,n){if(n>=bank.length)return bank.slice(); if(n<=0)return []; if(n===1)return [bank[0]];return Array.from({length:n},(_,i)=>bank[Math.round(i*(bank.length-1)/(n-1))]);}
function assessmentSteps(genre){const a={narrative:['Plan the story','Draft the opening','Develop the complication','Develop the climax and resolution','Revise and proofread','Finalise the story'],persuasive:['Plan the position and reasons','Draft the argument','Revise and finalise the argument'],informative:['Organise research notes','Draft the information text','Revise and finalise the text'],oral:['Prepare speaking notes','Deliver the presentation'],poetry:['Compose the poem','Revise and present the poem'],reading:['Complete the independent reading response']};return a[genre]||[];}

const newRules={Mathematics:mathematicsRules,Science:scienceRules,HPE:hpeRules,'Health and Physical Education':hpeRules,'Design and Technologies':technologiesRules,'Digital Technologies':technologiesRules,Dance:artsRules,Drama:artsRules,Music:artsRules,'Media Arts':artsRules,'Visual Arts':artsRules};
const artExamples={Dance:'body, space, time and dynamics in a short movement phrase',Drama:'role, voice, gesture and tension in a short scene',Music:'beat, rhythm, pitch and dynamics in a short musical phrase','Media Arts':'framing, shot size and sequencing in a storyboard','Visual Arts':'line, colour, shape and texture in a small artwork'};
function disciplinaryBank(subject,rs){return rs.flatMap(r=>{
 const rules=newRules[subject]||[];const match=rules.find(([pattern])=>new RegExp(pattern.trim(),'i').test(r.text));if(!match)return [];
 const [,title,model,practice,evidence,resources]=match;
 const target=r.text.replace(/^By the end of (Foundation|Year \d+),?\s*/i,'').replace(/^(students|they)\s+/i,'').replace(/\.$/,'');
 const art=artExamples[subject];const focus=title+' — '+r.grade+': '+target;
 return [item(focus,model+(art?' Focus example: '+art+'.':'')+'\nGuided practice: '+practice+'\nIndependent application: Complete a fresh example addressing '+target+'.\nYear-level guidance: '+r.grade+' — retain the exact demand and scope above.\nSuggested resources: '+resources,evidence+'; check against '+target+'.',[r.code])];
 });}

export function generateSequence({weeks,rows,plan}){
 const assessments=Object.values(plan.assessments?.byYear||{}); const task=text(assessments.map(a=>[a.title,a.taskEvidence,a.components?.map(c=>c.questionText),a.draftTask?.map?.(c=>c.question)]));
 const context=text([plan.setup?.title,plan.setup?.context,plan.integration?.authenticContext,plan.sequence?.know,plan.sequence?.understand,plan.sequence?.do,plan.sequence?.teachingPriorities]);
 const years=plan.setup?.yearLevels||uniq(rows.map(r=>r.grade));const early=years.length>0&&years.every(y=>/Foundation|Prep|Year [12]$/i.test(y));
 const subjects=uniq(weeks.flatMap(w=>w.lessons.map(l=>l.subject)));const queues={};const gaps=[];
 const hist= /historical fiction/i.test(task+' '+context)||rows.some(r=>/^AS-HASS-Y[456]-(01|02)$/.test(r.code)&&/colon|Federation|migration|1788/.test(r.text));
 for(const subject of subjects){const rs=rows.filter(r=>r.subject===subject);const count=weeks.flatMap(w=>w.lessons).filter(l=>l.subject===subject).length;let bank=[],final=[],genre='';
 if(subject==='English'){
 const detect=s=>/historical fiction|short stor|narrativ|retell|story writing/i.test(s)?'narrative':/persuas|argument|express an opinion/i.test(s)?'persuasive':/informative|information report|explanation text/i.test(s)?'informative':/poem|poetry/i.test(s)?'poetry':/oral presentation|speech/i.test(s)?'oral':'';
 genre=detect(task)||detect(context)||'reading';
 const base={narrative:early?earlyNarrative:hist?narrative:generalNarrative,persuasive,informative,reading,oral,poetry}[genre];
 bank=asItems(base);
 const needs=rs.map(r=>r.text).join(' ');
 if(/phonic|morphem|spell|fluently/i.test(needs))bank.splice(Math.min(5,bank.length),0,...asItems(language).filter(x=>/word|phrasing/i.test(x.purpose)));
 if(/spoken|listen|interact/i.test(needs)&&genre!=='oral')bank.splice(Math.min(10,bank.length),0,...asItems(oral).slice(0,2));
 if(genre!=='reading'&&/read, view|comprehend/i.test(needs))bank.splice(2,0,...asItems(reading).slice(0,2));
 if(early){bank=bank.filter(x=>!/evaluate supporting evidence|address another viewpoint|paraphrase source|develop a reason paragraph|connect paragraphs|line breaks/i.test(x.purpose));}
 bank=bank.map(x=>mapEnglish(adaptEnglish(x,years),rs));final=task.trim()?assessmentSteps(genre):[];
 }else if(subject==='HASS'){
 const content=hassContent.filter(x=>x.standardCodes.some(c=>rs.some(r=>r.code===c))).map(x=>({...item(x.purpose,x.activity,x.evidence,x.standardCodes)}));
 const skills=inquiry.map(([re,a,b,c])=>item(a,b,c,rs.filter(r=>!hassContent.some(h=>h.standardCodes.includes(r.code))&&re.test(r.text)).map(r=>r.code))).filter(x=>x.standardCodes.length);
 bank=[...skills.slice(0,1),...content,...skills.slice(1)];
 // When time is limited, retain content lessons and embed one related inquiry practice per lesson.
 if(content.length&&bank.length>count-1){bank=content.map((x,i)=>{const s=skills[i%Math.max(1,skills.length)];return s?{...x,activity:x.activity+' Inquiry focus: '+s.activity,evidence:x.evidence+' '+s.evidence,standardCodes:uniq([...x.standardCodes,...s.standardCodes])}:x;});}
 final=task.trim()?['Independently communicate historical or geographical inquiry findings']:[];
 }else if(newRules[subject]){bank=disciplinaryBank(subject,rs);const codes=new Set(rs.map(r=>r.code));const mapped=assessments.some(a=>(a.components||[]).some(c=>(c.selectedStandardCodes||[]).some(code=>codes.has(code))));final=mapped?['Complete the mapped '+subject+' assessment']:[];}
 const reserve=final.length&&count>1?Math.min(final.length,Math.max(1,Math.floor(count*.2))):0;const capacity=count-reserve;
 if(!bank.length){bank=[item('Teacher planning required','No suitable progression is available for this learning area or selection. Add a specific lesson focus.','Teacher to specify evidence.')];gaps.push(subject+': progression bank not yet available or no match.');}
 let queue=spread(bank,capacity);if(bank.length>capacity)gaps.push(subject+': '+(bank.length-capacity)+' candidate teaching experiences not allocated; review available time.');
 const practice=queue.filter(x=>!x.purpose.includes('Teacher planning'));let k=0;
 while(queue.length<capacity){if(!practice.length){queue.push(item('Teacher planning required','Add the next specific teaching experience.','Specify evidence.'));continue;}const x=practice[k%practice.length];const mode=Math.floor(k/practice.length)%3;k++;queue.push({...x,purpose:['Transfer: ','Retrieve and refine: ','Independent practice: '][mode]+x.purpose,activity:mode===0?'Apply this skill to a new text, source or example from the unit. '+x.activity:mode===1?'Recall the steps without notes, correct a misconception, then complete a fresh example. '+x.activity:'Complete a fresh example without teacher modelling; compare with success criteria. '+x.activity,phase:'Review / consolidation'});}
 for(const a of spread(final,reserve))queue.push({...item(a,'Complete this stage independently under the agreed assessment conditions.','Retain the student’s own work for judgement.'),phase:'Assessment'});
 queues[subject]=queue.map(x=>({...x,integration:hist&&subjects.includes('English')&&subjects.includes('HASS')?'Use taught historical knowledge and source-supported details where relevant; retain separate HASS inquiry evidence.':''}));
 }
 // Enrich teaching experiences without changing lesson allocations or assessment conditions.
 for(const subject of subjects){queues[subject]=queues[subject].map(x=>{
 if(x.phase==='Assessment'||x.purpose.includes('Teacher planning'))return x;
 if(newRules[subject])return x;
 const original=x.activity; const bank=subject==='English'?englishDetail:subject==='HASS'?hassDetail:[];
 const detail=bank.find(([re])=>re.test(x.purpose));
 if(!detail)return {...x,activity:original+'\nIndependent check: '+x.evidence};
 const [,model,guided,independent,vocab,resources]=detail;
 const review=x.phase==='Review / consolidation';
 const early=subject==='English'&&years.every(y=>/Foundation|Prep|Year [12]$/i.test(y));
 const differentiation=subject==='English'?englishExpectations(x.purpose,years):x.evidence;
 return {...x,activity:original+'\n\n'+(review?'Retrieval and transfer: ':'Explicit teaching / modelling: ')+model+'\nGuided practice: '+guided+'\nIndependent application: '+(early?'Use oral rehearsal, drawing or short writing as appropriate. ':'')+independent+'\nYear-level guidance: '+differentiation+'\nVocabulary: '+vocab+'\nSuggested resources: '+resources};
 });}
 const result=weeks.map(w=>({...w,lessons:w.lessons.map(l=>({...l,...queues[l.subject].shift()}))}));const covered=new Set(result.flatMap(w=>w.lessons.flatMap(l=>l.standardCodes||[])));for(const r of rows)if(!covered.has(r.code))gaps.push(`${r.grade} ${r.subject}: ${r.text}`);return {weeks:result,gaps};
}
