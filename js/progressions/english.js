// Authored teaching pathways. Codes are candidate links, not proof of full coverage.
const row=(purpose,activity,evidence)=>({purpose,activity,evidence});
const path=s=>s.trim().split('\n').map(l=>row(...l.split('|')));
export const earlyNarrative=path(`Recognise story events|Read a picture book and arrange three event pictures.|Retell events in order.
Describe a character|Choose a character picture and orally describe appearance and feelings.|Give two relevant details.
Describe a setting|Draw the place where a story happens and label visible details.|Name the setting and a detail.
Rehearse a complete sentence|Say who did what; count words on fingers and write the sentence.|Write or dictate a complete idea.
Create an engaging opening|Compare a quiet opening with an action or sound opening; orally rehearse alternatives.|Choose and record an opening.
Introduce a problem|Use picture cards to show what the character wants and what goes wrong.|Tell a plausible problem.
Sequence attempts to solve a problem|Arrange two attempts on a story map and orally link them.|Retell attempts in order.
Resolve the problem|Draw and explain how the character solves the problem.|Ending connects to the problem.
Add descriptive words|Replace a general noun or verb with a more precise word.|Use a descriptive word in a sentence.
Link story events|Use first, next and finally to orally rehearse a story.|Retell a connected sequence.
Write a practice story|Use a picture plan to write a different short story.|Collect a coherent short story.
Check sentence boundaries|Read a practice sentence aloud and mark its beginning and end.|Correct capitals and full stops.`);
export const persuasive=path(`Recognise opinions and facts|Sort statements about a familiar issue into facts and opinions.|Explain one sorting choice.
Identify audience and purpose|Compare two messages about the same issue addressed to different audiences.|Name the audience and intended effect.
State a clear position|Compare vague and precise claims; write a position on a practice issue.|State a defensible position.
Generate relevant reasons|Sort possible reasons by relevance to the claim.|Select two relevant reasons.
Explain a reason|Expand a reason using because and a concrete example.|Write a reason with explanation.
Distinguish evidence from assertion|Compare unsupported claims with claims supported by a source.|Match a source detail to a claim.
Evaluate supporting evidence|Rank source details for relevance and reliability.|Justify the strongest evidence.
Organise an argument|Arrange claim, reasons and conclusion on a planning strip.|Produce a logical argument plan.
Develop a reason paragraph|Model a topic sentence, explanation and example; write a new paragraph.|Collect a developed reason.
Choose persuasive vocabulary|Compare weak and strong modality and emotive words.|Explain a deliberate word choice.
Address another viewpoint|Consider a plausible objection and respond respectfully with evidence.|Write a reasoned response.
Connect arguments|Use connectives to signal addition, contrast and cause.|Revise links between reasons.
Write an effective conclusion|Compare conclusions that repeat or synthesise reasons.|Write a conclusion linked to the claim.
Rehearse an argument|Present a practice position to a partner and answer a question.|Observe a clear position and supporting detail.
Draft a practice argument|Write on a parallel issue using the taught structure.|Collect a complete practice response.
Revise for persuasion|Compare the draft with criteria and strengthen a weak reason.|Show a substantive revision.`);
export const informative=path(`Identify information text purpose|Compare a story and information text on the same topic.|Identify purpose and features.
Pose a research question|Turn a broad topic into answerable questions.|Record a focused question.
Locate relevant facts|Scan headings and captions to locate answers.|Record relevant source details.
Distinguish fact and opinion|Sort factual and subjective statements.|Explain one distinction.
Group related information|Sort fact cards into meaningful categories.|Label categories accurately.
Plan an information text|Arrange categories into a logical sequence with headings.|Produce an organised plan.
Write a topic sentence|Compare broad and focused topic sentences.|Write a focused topic sentence.
Elaborate with supporting details|Expand a topic sentence using facts and examples.|Write a developed paragraph.
Explain cause and effect|Link a cause to its consequence using because or therefore.|Write a causal explanation.
Use technical vocabulary|Build a glossary from the topic and apply terms in sentences.|Use terms accurately.
Connect paragraphs|Use repeated key terms and connectives to guide the reader.|Revise links between paragraphs.
Use diagrams and captions|Match diagrams to information and write informative captions.|Create a labelled visual supporting meaning.
Paraphrase source information|Compare copied and paraphrased notes; restate a fact accurately.|Produce accurate own-word notes.
Draft a practice information text|Write about a parallel topic using the plan and taught features.|Collect a coherent draft.
Revise for clarity and accuracy|Check facts against sources and remove irrelevant details.|Show two justified revisions.`);
export const reading=path(`Locate explicit information|Read a short text and highlight words answering who, what, where or when.|Answer using a text detail.
Sequence ideas and events|Arrange event or idea cards after reading.|Explain the sequence.
Visualise meaning|Draw a scene from a passage and label the words that informed it.|Connect drawing to text clues.
Infer character feelings|Combine an action or dialogue clue with background knowledge.|State an inference with a clue.
Identify main ideas|Sort key details from interesting but minor details.|State the main idea.
Summarise a passage|Condense a paragraph into one sentence without copying.|Give an accurate summary.
Compare text structures|Mark the stages of two texts with different purposes.|Explain a structural difference.
Interpret images and words|Compare what an image adds to a written passage.|Explain a visual contribution.
Explain literary effects|Compare literal and figurative wording in a passage.|Explain how wording shapes meaning.
Compare perspectives|Read two accounts of an event and identify differences in emphasis.|Support a comparison with evidence.
Evaluate a text|Judge how well a text achieves its purpose using specific evidence.|Give a supported judgement.`);
export const language=path(`Build topic vocabulary|Teach meanings with examples and non-examples; use words orally in context.|Use a new word accurately.
Build words from meaningful parts|Sort related words by base and affix; discuss changes in meaning.|Explain a word part and its meaning.
Decode unfamiliar words|Segment a word into syllables and graphemes; blend and reread the sentence.|Read a new word accurately.
Read with phrasing|Mark phrase boundaries in a short passage; echo read then reread independently.|Read with appropriate pauses.
Construct complete sentences|Sort fragments and complete sentences; repair fragments.|Write a complete sentence.
Expand sentences|Add where, when or how details to a short sentence.|Write an expanded sentence.
Combine related ideas|Join two clauses using an appropriate conjunction.|Write a grammatical combined sentence.
Maintain consistent tense|Locate tense shifts in a passage and revise them.|Correct inconsistent tense.
Use punctuation accurately|Edit a short passage for the punctuation taught.|Explain and correct an error.
Spell unfamiliar words|Map sounds and meaningful parts before writing a new word.|Spell a transfer word and explain strategy.`);
export const oral=path(`Listen for key ideas|Listen to a short account and record its main point.|Retell the key idea.
Take turns and respond|Practise listening, paraphrasing and asking a relevant question.|Respond to a partner’s idea.
Organise spoken ideas|Arrange speaking notes into opening, main ideas and ending.|Deliver an ordered retell.
Elaborate spoken ideas|Add an example or reason to a spoken statement.|Give relevant supporting detail.
Use voice purposefully|Compare delivery with different pace, volume and emphasis.|Choose suitable delivery.
Rehearse a presentation|Present to a partner and use feedback to improve clarity.|Deliver a revised practice presentation.`);
export const poetry=path(`Recognise sound patterns|Read poems aloud and mark repeated sounds or rhyme.|Identify a sound pattern.
Explore rhythm|Clap beats and compare line lengths in poems.|Read a line with rhythm.
Create imagery|Replace literal description with sensory or figurative language.|Compose an image-rich line.
Choose line breaks|Compare different arrangements of the same words.|Explain a line break choice.
Compose a practice poem|Select a topic and arrange purposeful words and lines.|Produce a coherent poem.
Revise and perform poetry|Read aloud and refine sound, imagery and pacing.|Explain a revision.`);
export function adaptEnglish(x,years){return {...x,years};}
// Focus-specific worked examples and differentiated practice.
export const englishDetail = [
[/similes/i,'Compare using like or as: The ship rocked like a cradle. Contrast with a literal sentence.','Jointly compare a sound or movement with a familiar object.','Write a fresh comparison in a setting description.','simile, comparison, imagery','Model sentences and setting image'],
[/metaphor/i,'Compare The wind was a roaring beast with The wind was strong; discuss implied comparison.','Generate metaphors for weather or emotion and discuss meaning.','Write a metaphor and explain its effect.','metaphor, imagery, atmosphere','Model sentences'],
[/sensory|setting/i,'Model expanding a place description with a specific sound, sight or texture; distinguish observed detail from invention.','Annotate a setting image and jointly compose a description.','Describe a different part of the setting using selected details.','setting, sensory detail, atmosphere','Setting image and mentor text'],
[/character|emotion|show rather/i,'Compare She was worried with She gripped the railing and stared at the waves. Identify action and implied feeling.','Build a character profile and jointly infer feelings from actions.','Write a short scene showing a character response.','motivation, action, emotion','Character profile and mentor passage'],
[/viewpoint/i,'Compare I watched the ship leave with She watched the ship leave; discuss what each narrator knows.','Retell a shared event from two viewpoints.','Rewrite a scene maintaining one viewpoint.','narrator, viewpoint, perspective','Two versions of a scene'],
[/structure|plot|complication|climax|ending|opening|tension|story events/i,'Use a short mentor story and trace how the character goal, problem and outcome connect. Model the named story stage.','Jointly plan or revise the named stage on a story map.','Create that stage for a different practice story.','plot, complication, resolution, pacing','Mentor story and story map'],
[/historical fiction/i,'Compare a source-supported fact with an invented event in a historical story. Explain that plausible fiction is not historical evidence.','Mark factual and invented details in a mentor passage.','Classify details in a fresh passage and explain one choice.','historical fiction, fact, invention, source','Historical source and mentor story'],
[/vocab|word choice|descriptive words/i,'Compare went, trudged and hurried; discuss how each changes meaning.','Choose precise replacements in a shared sentence.','Revise two sentences and explain a word choice.','noun, verb, adjective, precision','Word bank and model sentences'],
[/dialogue/i,'Model punctuation in “Wait!” she called. Explain how speech reveals character or advances action.','Jointly punctuate and improve a two-speaker exchange.','Write a short exchange for a practice scene.','dialogue, quotation marks, speaker','Dialogue examples'],
[/sentence|tense|punctuation|paragraph|cohes|connect|link/i,'Use a short flawed passage to demonstrate the named convention; compare before and after.','Correct a second example together and explain the change.','Apply the convention to a fresh passage.','sentence, clause, cohesion, punctuation','Short worked passage'],
[/phonic|decode|spell|word parts|meaningful parts/i,'Model segmenting a selected unit word into sounds and, where appropriate, meaningful parts.','Map and blend related words using the taught pattern.','Read or spell an unfamiliar word with the same pattern.','phoneme, grapheme, morpheme','Word cards and sound boxes'],
[/reason|argument|position|opinion|persuas|claim/i,'Compare a claim alone with a claim supported by a relevant reason and example.','Sort reasons for a familiar issue and jointly construct a supported claim.','Write a response on a different familiar issue.','claim, reason, evidence, audience','Opinion cards and model argument'],
[/research|fact|information|technical|topic/i,'Model selecting a relevant fact from a short source and recording it in your own words.','Sort source notes under headings and jointly explain one fact.','Record or communicate a relevant fact from a new source.','source, fact, topic, evidence','Short information sources'],
[/read|infer|summari|visualis|predict|comprehen/i,'Think aloud using a short passage to demonstrate the named comprehension strategy; point to textual clues.','Apply the strategy to a second paragraph together.','Respond to a fresh passage using a textual clue.','clue, inference, main idea','Short reading passages'],
[/oral|listen|voice|presentation|rehearse/i,'Demonstrate a short spoken response and contrast clear and unclear delivery.','Rehearse with a partner and give feedback on the named skill.','Deliver a fresh short response independently.','pace, volume, audience, clarity','Speaking prompt and checklist'],
[/poem|poetry|rhythm|rhyme|sound|imagery|line breaks/i,'Read two short lines aloud and demonstrate how sound or imagery changes their effect.','Experiment with the named device in a shared line.','Compose or revise a line independently.','rhythm, sound, imagery','Short poems']
];
export function englishExpectations(purpose,years){return years.map(y=>{const n=Number(String(y).match(/\d+/)?.[0]||0); const level=n===0?'point, draw or orally demonstrate':n===1?'orally rehearse and record a simple example':n===2?'record a connected example and explain a choice':n===3?'apply the skill with relevant detail':n===4?'apply accurately and explain a relevant choice':n===5?'apply deliberately and explain the effect': 'adapt the skill and justify its effect or suitability';return `${y}: ${level} for ${purpose.toLowerCase()}.`;}).join('\n');}
