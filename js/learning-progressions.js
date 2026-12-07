// Each entry: learning intention, practical teaching experience, observable evidence.
export const narrative = [
['Recognise historical fiction and its purpose','Read a model story; distinguish historical facts from invented characters or events.','Annotate one factual and one fictional detail.'],
['Identify narrative structure','Colour-code orientation, complication, climax and resolution in a model.','Sequence the four parts and explain their functions.'],
['Establish an authentic setting','Compare a historical source with a story setting; list period-appropriate details.','Write two historically plausible setting details.'],
['Use sensory details','Model replacing a general description with sights, sounds and textures; jointly describe a setting.','Write a setting paragraph using three senses.'],
['Choose precise vocabulary','Compare general and precise verbs and nouns from the model; revise a description.','Explain two deliberate word choices.'],
['Develop believable characters','Use historical evidence to infer daily experiences; create a character profile.','Profile includes motivation and period-appropriate details.'],
['Establish narrative viewpoint','Rewrite a short scene from another character’s viewpoint.','Maintain a consistent viewpoint.'],
['Show rather than tell emotions','Model replacing emotion labels with actions and physical responses.','Write a scene that implies an emotion.'],
['Use similes','Compare literal and figurative descriptions; compose comparisons suited to the setting.','Write an effective simile and explain its effect.'],
['Use metaphors','Distinguish metaphors from similes; revise a description with a metaphor.','Explain the image created by a metaphor.'],
['Use personification','Model giving a setting human qualities; practise describing atmosphere.','Create purposeful personification.'],
['Use alliteration and onomatopoeia','Compare sound effects in model sentences; revise a moment of action.','Choose a sound device suited to the scene.'],
['Write purposeful dialogue','Model dialogue that reveals character and moves action forward.','Write an exchange with appropriate punctuation.'],
['Plan a coherent plot','Use a story graph to connect character goals, historical events and complications.','Plot has a logical cause-and-effect chain.'],
['Create a sizzling start','Compare action, dialogue and sensory openings; draft alternatives.','Select an opening and justify its effect.'],
['Introduce a complication','Model how a historical circumstance creates a problem for a character.','Write a plausible complication linked to the setting.'],
['Build tension progressively','Plan pebble, rock and boulder complications; increase stakes in each.','Sequence three escalating problems.'],
['Develop a climax','Model slowing a critical moment using action, detail and sentence length.','Draft a climax that resolves the central conflict.'],
['Create an impactful ending','Compare endings that resolve the problem and reveal change.','Write an ending linked to the character goal.'],
['Organise narrative paragraphs','Model paragraph breaks for shifts in time, place, speaker or action.','Paragraph a scene logically.'],
['Connect events cohesively','Revise a scene using temporal links, reference words and consistent tense.','Check cohesion and tense across paragraphs.'],
['Vary sentence structures','Compare short action sentences and longer descriptive sentences.','Revise three sentences for deliberate effect.'],
['Integrate historical evidence','Compare a source with a fictional scene; revise inaccurate or anachronistic details.','Identify source-supported details in a scene.'],
['Construct a complete practice narrative','Jointly plan a different historical event and model connecting scenes.','Produce a coherent practice story plan.'],
['Draft a practice narrative','Independently draft from the practice plan, applying previously taught techniques.','Check structure, historical plausibility and language.'],
['Revise for reader engagement','Compare draft openings, tension and endings against success criteria.','Explain and make two substantive revisions.'],
['Edit language conventions','Model proofreading for spelling, punctuation, dialogue and grammar.','Correct errors in a practice passage.'],
['Prepare for independent authorship','Complete a short independent practice scene and self-check against criteria.','Identify readiness and remaining learning needs.']
];
export const genres = {
 persuasive: [['Identify claim and audience','Compare two arguments and identify their intended audience.','State a claim and audience.'],['Develop reasons','Sort relevant and irrelevant reasons for a claim.','Select two relevant reasons.'],['Support reasons with evidence','Match evidence to claims and explain the connection.','Write a supported reason.'],['Organise an argument','Plan introduction, arguments and conclusion.','Sequence reasons logically.'],['Use persuasive language','Compare modality and rhetorical devices; revise a paragraph.','Explain the effect of a language choice.'],['Revise an argument','Check a practice response against criteria.','Improve evidence and cohesion.']],
 informative: [['Identify purpose and audience','Examine a model information text and its features.','Identify purpose and structure.'],['Gather relevant facts','Sort source details into relevant categories.','Record accurate facts.'],['Organise information','Plan headings and paragraphs around main ideas.','Produce a logical plan.'],['Explain ideas clearly','Model topic sentences and supporting details.','Write a coherent paragraph.'],['Use technical vocabulary','Define and apply subject terms in context.','Use terms accurately.'],['Revise an informative response','Check accuracy, organisation and clarity.','Improve a practice response.']]
};

// General narrative uses the same craft progression without requiring history.
export const generalNarrative = narrative.map(([a,b,c]) => [a,b,c].map(t => t.replace(/historical fiction/gi,'narrative fiction').replace(/historically plausible/gi,'believable').replace(/historically appropriate/gi,'context-appropriate').replace(/historical plausibility/gi,'plausibility').replace(/historical evidence/gi,'background information').replace(/historical source/gi,'setting reference').replace(/historical event/gi,'story event').replace(/historical circumstance/gi,'story circumstance').replace(/historical facts/gi,'real-world facts').replace(/historical/gi,'story').replace(/anachronistic/gi,'inconsistent')));
export const history = [
[/first British colony/i,'Explain the origins of the first British colony','Sequence the decision to establish a penal colony, the First Fleet and settlement in 1788; compare reasons using source extracts.','Year 4: describe the events and causes using a timeline and a source detail.'],
[/effects of colonisation/i,'Describe the effects of colonisation','Compare accounts of dispossession, changes to Country and settler experiences; organise effects on people and environments.','Year 4: describe an effect on people and an effect on environments with evidence.'],
[/colonies.*after 1800/i,'Explain why later British colonies were established','Compare reasons for establishing later colonies using a timeline and historical accounts.','Year 5: explain reasons for establishment using cause-and-effect links.'],
[/significant individuals or groups/i,'Explain contributions to colonial development','Compare two individuals or groups, including First Nations perspectives where relevant; trace their roles and impacts.','Year 5: explain a contribution and its impact using evidence.'],
[/Federation.*democracy|led to Australian Federation/i,'Explain the path to Federation','Sequence key events leading to 1901; compare arguments for Federation and examine citizenship and exclusions.','Year 6: explain how a person, event and idea contributed to Federation.'],
[/levels of government/i,'Explain government and democratic values','Sort local, state and federal responsibilities; match institutions to roles and discuss a democratic decision-making scenario.','Year 6: explain responsibilities and a democratic value using examples.'],
[/migration.*since Federation/i,'Explain migration since Federation','Compare two migration accounts from different periods; chart reasons for migration and effects on people and society.','Year 6: explain causes and effects using source evidence.']
];
export * from './progressions/english.js';
export * from './progressions/hass.js';

export * from './progressions/mathematics.js';
export * from './progressions/science.js';
export * from './progressions/hpe.js';
export * from './progressions/technologies.js';
export * from './progressions/arts.js';
