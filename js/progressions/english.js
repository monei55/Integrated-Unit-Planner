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
export function adaptEnglish(x,years){const notes=years.map(y=>{const n=Number(y.match(/\d+/)?.[0]||0);return `${y}: ${n===0?'oral rehearsal, pictures and emergent writing':n===1?'simple sentences and familiar vocabulary':n===2?'linked simple and compound sentences':n===3?'grouped ideas, relevant details and compound sentences':n===4?'linked paragraphs, complex sentences and precise details':n===5?'expanded ideas, complex sentences and deliberate vocabulary': 'elaborated ideas, varied structures and deliberate language choices'}`;});return {...x,activity:x.activity+'\nYear-level access and response expectations: '+notes.join('; ')+'.'};}
