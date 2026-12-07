// Exact achievement-standard identifiers from the supplied curriculum dataset.
const entries=`F-01|Significant people and events|Arrange pictures of personal milestones and discuss how families celebrate events.|Name a significant person or event and a celebration.
F-02|Special places and their features|Explore photographs of familiar places; sort features and discuss caring actions.|Identify a feature, a reason a place matters and a caring action.
Y1-01|Family life then and now|Compare photographs of daily life across generations; sort changes and continuities.|Identify one change and one continuity.
Y1-02|Features and care of local places|Label natural, managed and constructed features on a local map; compare photographs over time.|Identify feature types and a caring action.
Y2-01|Significance of local heritage|Examine photographs and accounts of a local person, group or building.|Identify why it matters to the community.
Y2-02|Technology and daily life|Compare old and new tools and discuss how tasks changed.|Identify an effect of technological change.
Y2-03|Places at different scales|Locate school, town, state and country on nested maps.|Identify a place at two scales.
Y2-04|Connections between places|Trace journeys, goods or communication between familiar places.|Identify a connection and its purpose.
Y3-01|People and community change|Sequence local changes and examine a contributor using sources.|Describe a cause, effect and contribution.
Y3-02|Australian commemorations and symbols|Compare the origins and meanings of selected commemorations and symbols, including diverse perspectives.|Identify significance with a relevant detail.
Y3-03|Australia and neighbouring places|Locate states, territories and neighbouring countries on maps.|Describe relative locations using geographical terms.
Y3-04|People and connections to places|Compare two places and examine how people connect to them, including First Nations connections to Country.|Identify similarities, differences and connections.
Y3-05|Rules and community participation|Compare scenarios with and without rules; investigate a community contribution.|Describe why a rule matters and a contribution.
Y4-01|Experiences before and after 1788|Compare historical accounts and First Nations perspectives on life before and following British settlement.|Describe diverse experiences using evidence.
Y4-02|Origins of the first British colony|Sequence events leading to 1788 and compare reasons for establishing the colony.|Describe events and causes with a source detail.
Y4-03|Effects of colonisation|Compare accounts of dispossession, changes to Country and settler experiences.|Describe effects on people and environments using evidence.
Y4-04|Environments and resource management|Compare uses of a local resource and examine sustainable management practices.|Describe importance and a sustainable management approach.
Y4-05|Local government and identity|Investigate council services, local laws and community groups; discuss influences on identity.|Describe roles and factors shaping identity.
Y5-01|Establishment of colonies after 1800|Compare reasons for establishing later colonies using timelines and historical accounts.|Explain causes using evidence.
Y5-02|People and colonial development|Investigate significant individuals or groups and trace contributions and impacts, including First Nations perspectives.|Explain roles and impacts with evidence.
Y5-03|Human influence on places|Compare land-use maps and investigate management choices.|Explain how people influence places and manage spaces.
Y5-04|Democracy and civic participation|Compare democratic decision-making scenarios and investigate a civic campaign.|Explain democratic values and how people pursue civic goals.
Y5-05|Resources, needs and wants|Sort resources and compare choices under limited availability.|Explain how resources meet needs and wants.
Y6-01|Federation, democracy and citizenship|Sequence events leading to Federation; compare arguments and examine citizenship and exclusions.|Explain roles of people, events and ideas.
Y6-02|Migration since Federation|Compare migration accounts from different periods and chart causes and effects.|Explain causes and effects using evidence.
Y6-03|Global geographical connections|Compare maps and data for two countries; trace trade or migration connections.|Explain diversity and effects of interconnections.
Y6-04|Government institutions and responsibilities|Sort local, state and federal responsibilities; examine a democratic decision-making scenario.|Explain institutions, responsibilities and democratic values.
Y6-05|Informed consumer choices|Compare advertisements, prices and product information against a budget and criteria.|Explain influences and justify an informed choice.`;
export const hassContent=entries.split('\n').map(l=>{const [code,purpose,activity,evidence]=l.split('|');return {standardCodes:['AS-HASS-'+code],purpose,activity,evidence};});
export const inquiry=[
[/pose questions|develop questions/i,'Develop inquiry questions','Turn observations into answerable questions; choose a question that can be investigated.','Record a focused question.'],
[/collect|locate|sort and record/i,'Gather and organise source evidence','Locate details in supplied sources; record them under question headings and identify their origin.','Collect organised source notes.'],
[/evaluate sources|perspectives|interpret information/i,'Interpret sources and perspectives','Compare two sources about the same topic; identify what each shows and whose perspective is represented.','Explain a source difference with evidence.'],
[/patterns|trends|different formats/i,'Interpret patterns in evidence','Compare a table, map or timeline with a related source and identify a pattern.','Describe a pattern supported by data.'],
[/conclusions/i,'Draw evidence-based conclusions','Match claims to source details; distinguish supported and unsupported conclusions.','State a conclusion supported by evidence.'],
[/propos|actions or responses/i,'Consider possible responses','Compare two possible responses against agreed criteria and consider consequences.','Propose a response with a reason.'],
[/present|share observations|share narratives/i,'Communicate inquiry findings','Organise source notes into a description or explanation using disciplinary terms.','Present findings with source references.']];

export const hassDetail = [
[/first British colony/i,'Locate Britain and Sydney Cove on a map; explain penal transportation and the establishment of the colony in 1788.','Sequence source cards and distinguish causes from events.','Construct a timeline with a source-supported cause.','First Fleet, colony, transportation','Map, timeline and historical extracts'],
[/colonisation|before and after/i,'Compare First Nations connections to Country before colonisation with documented changes following settlement.','Sort source details into effects on people and environments; discuss perspectives respectfully.','Describe a documented effect and cite its source.','Country, colonisation, dispossession','First Nations-authored sources and historical accounts'],
[/colonies after|colonial development/i,'Locate later colonies and distinguish reasons for establishment from subsequent developments.','Compare two historical accounts using a cause–effect chart.','Explain a cause or contribution using source evidence.','settlement, development, cause, impact','Historical maps and accounts'],
[/Federation/i,'Explain the six colonies joining in 1901 and distinguish Federation from citizenship rights.','Sequence key events and compare arguments and exclusions.','Explain a contribution or idea with evidence.','Federation, constitution, citizenship','Timeline and historical extracts'],
[/migration/i,'Distinguish reasons people migrate from effects of migration; compare accounts from different periods.','Organise source details in a cause–effect chart.','Explain one cause and one effect with evidence.','migration, cause, effect','Migration accounts and timeline'],
[/government|democra|rules|civic/i,'Distinguish responsibilities, rules and democratic decision-making using a community scenario.','Sort scenarios by the relevant institution or responsibility.','Explain a decision or responsibility in a new scenario.','government, responsibility, democracy','Scenario cards and council information'],
[/sources|inquiry|evidence|perspectives/i,'Compare a photograph and written account; identify creator, date, information and limitations where available.','Jointly record a relevant detail and its source; distinguish observation from inference.','Select evidence from a fresh source and explain relevance.','source, evidence, perspective','Age-appropriate source extracts'],
[/places|environment|geograph|resource/i,'Use a map or photograph to identify the named geographical features or relationships.','Compare two places or resource-use examples using a labelled organiser.','Describe or explain the named relationship using a map or source detail.','place, environment, connection','Maps, photographs and local data'],
[/consumer|needs and wants/i,'Distinguish needs and wants and compare choices under a limited budget.','Compare two options using price and suitability.','Justify a choice in a fresh scenario.','need, want, budget, choice','Price cards and scenario']
];
