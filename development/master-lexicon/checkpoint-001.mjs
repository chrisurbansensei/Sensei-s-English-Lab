// Master Lexicon Part 2 — checkpoint 001 — 2026-12-06
// Parent: 1b16ffe1d032adcd954416f4a6e1110765e456eb
// Additive overlay; original exam inventory and student Dojo are unchanged.
// Status: editorial sense/derivation review, NOT complete or teacher-certified.
// Row schema: family|POS|lemma|inflection or degree|countability / usage|meaning.
// V rows: family|V|base|3sg,past,pp,ing|sense definitions and frames (see grammar policy).
// E rows: family|E|expression|type|meaning. Multiple definitions are separated by semicolons.
export const metadata = {
  version:"2.2.0-dev.001", date:"2026-12-06", sourceCommit:"1b16ffe1d032adcd954416f4a6e1110765e456eb",
  scope:"Finish existing B1/B2 families before wider A1–C2 general/topic lexicon",
  sourceAudit:{groups:276,headwords:395,examTargets:320,acceptedAnswerOccurrences:346,exactHeadwordMatch:true,exactExamMatch:true},
  reviewedGroupIds:["review-able","review-academy","review-accept","review-accompany","review-accurate","review-acknowledge","review-active","review-add","review-admire","review-admit","review-adult","review-advice"],
  sourceHeadwords:18, nextSourceGroupIndex:12, totalSourceGroups:276,
  reviewStatus:"editorial_draft", examPolicy:"Preserve all original prompt/task/item/answer mappings; do not promote semantic neighbours to interchangeable word-formation answers.",
  releasePolicy:"No claim of completion until sense-level verification, inflections, grammar eligibility, contexts and integration tests pass.",
  backupPolicy:"Each development checkpoint must have a GitHub commit and a local ZIP; retain prior versions."
};
export const grammarPolicy = {
  masterActive:12, masterPassive:12,
  rarePassive:["present_perfect_progressive","past_perfect_progressive","future_progressive","future_perfect_progressive"],
  dojoDefault:"8 usual passive patterns, filtered by sense and natural usage; rare patterns excluded from ordinary B1/B2 practice.",
  masterRare:"Record all four as structurally possible but marked rare/marked; only generate for independently reviewed eligible senses with an explicit context and opt-in.",
  constraints:["No passive for purely intransitive senses; review prepositional passives separately.","Do not force progressive on stative senses; active and passive progressive eligibility are distinct.","Do not treat adjectives or participles as interchangeable syntactic functions.","Keep lexical negation separate from clause negation.","A generated fragment is not a validated sentence or exercise.","Modal and defective verbs, variant inflections, nonfinite forms and contractions require separate sense-aware review."],
  contextualExamples:[
    ["present_perfect_progressive","The bridge has been being repaired for weeks.","Rare; prefer an active clause or 'has been under repair'."],
    ["past_perfect_progressive","The bridge had been being repaired for weeks before the storm.","Rare; prefer 'had been under repair'."],
    ["future_progressive","The bridge will be being repaired at noon.","Uncommon but possible; often prefer 'will be under repair'."],
    ["future_perfect_progressive","By June, the bridge will have been being repaired for a year.","Highly marked; prefer 'will have been under repair for a year'."]
  ]
};
export const groupMap = {
 "review-able":["able","capable","capacity"],"review-academy":["academy"],"review-accept":["accept"],
 "review-accompany":["accompany"],"review-accurate":["accurate"],"review-acknowledge":["acknowledge"],
 "review-active":["act","activate","react","interact","enact"],"review-add":["add"],"review-admire":["admire"],
 "review-admit":["admit"],"review-adult":["adult"],"review-advice":["advice"]
};
export const rows = `
able|N|ability|abilities|C/U|skill or power to do something
able|N|inability|inabilities|usually U; C for specific limitations|lack of ability
able|N|disability|disabilities|C/U|impairment or disability-related limitation; not simply lack of ability
able|N|enablement||usually U; formal/technical|act of making something possible
able|N|disablement||usually U; formal|process or state of disabling
able|N|ableism||U|discrimination against disabled people
able|N|ableist|ableists|C|person who expresses ableist attitudes
able|ADJ|able|abler/ablest; more/most able|gradable|having ability; able to do something
able|ADJ|unable||normally not graded in able-to frame|not able to do something
able|ADJ|disabled||sense-dependent degree|having a disability; made inoperative
able|ADJ|enabling||context-dependent|making something possible
able|ADJ|ableist|more/most ableist|gradable|discriminatory towards disabled people
able|ADV|ably|more/most ably|gradable|competently
able|V|enable|enables,enabled,enabled,enabling||make possible: enable access; allow someone to do something: enable pupils to learn
able|V|disable|disables,disabled,disabled,disabling||make inoperative: disable a feature; cause impairment: disable a person
able|E|be able to do|complement|have the ability or opportunity to do
able|E|enable someone to do|complement|make an action possible for someone
able|E|unable to attend|collocation|not able to attend
able|E|inability to do|complement|lack of ability to do
capable|N|capability|capabilities|C/U|ability or potential to perform a function
capable|N|incapability|incapabilities|usually U; less common|lack of capability
capable|ADJ|capable|more/most capable|gradable|competent or having the capacity to do
capable|ADJ|incapable|more/most incapable|context-dependent|not capable; incapable of doing
capable|ADV|capably|more/most capably|gradable|competently
capable|ADV|incapably||rare|in an incapable manner; recognition only
capable|E|be capable of doing|complement|have the ability to do
capable|E|demonstrate capability|collocation|show an ability
capacity|N|capacity|capacities|C/U|maximum amount; ability; official role
capacity|N|incapacity|incapacities|usually U; C specific limitations|lack of physical, legal or mental capacity
capacity|N|incapacitation||U; formal|act or state of being made unable to function
capacity|ADJ|incapacitated||normally non-gradable|unable to function due to injury or other cause
capacity|ADJ|incapacitating||context-dependent|causing inability to function
capacity|V|incapacitate|incapacitates,incapacitated,incapacitated,incapacitating||render unable to function: incapacitate a person
capacity|E|at full capacity|collocation|at maximum operating or holding level
capacity|E|in one's capacity as|fixed expression|in one's role as
academy|N|academy|academies|C|school or institution for training or scholarship
academy|N|academic|academics|C|university teacher or researcher
academy|N|academia||U|the academic community or world
academy|N|academician|academicians|C; formal|member of an academy; regional usage varies
academy|N|academics||plural; especially US educational usage|academic studies or performance; distinguish plural of academic
academy|ADJ|academic|more/most academic|gradable in some senses|related to education or scholarship; theoretical rather than practical
academy|ADJ|non-academic||usually relational|not connected to academic work
academy|ADV|academically||context-dependent|in relation to academic work or standards
academy|E|academic achievement|collocation|success in education
academy|E|academic research|collocation|scholarly investigation
academy|E|academic year|collocation|annual teaching period
academy|E|academic qualifications|collocation|educational credentials
accept|N|acceptance|acceptances|C/U; C specific acceptances|agreement to receive or recognise; approval; coming to terms with reality
accept|N|acceptability||U|degree to which something is acceptable
accept|N|non-acceptance||U; formal|failure or refusal to accept
accept|N|unacceptability||U|quality of being unacceptable
accept|N|acceptor|acceptors|C; specialised|person or entity accepting something; technical senses separate
accept|N|accepter|accepters|C; uncommon|person who accepts
accept|ADJ|acceptable|more/most acceptable|gradable|satisfactory or permitted
accept|ADJ|unacceptable|more/most unacceptable|gradable|not satisfactory or permitted
accept|ADJ|accepted||sense-dependent|generally recognised or agreed on; participial use separate
accept|ADJ|accepting|more/most accepting|gradable|tolerant or willing to accept
accept|ADJ|unaccepted||normally non-gradable|not accepted
accept|ADV|acceptably|more/most acceptably|gradable|in an acceptable manner
accept|ADV|unacceptably||degree modifier or manner|to an unacceptable degree
accept|V|accept|accepts,accepted,accepted,accepting||agree to receive: accept an offer; acknowledge as true: accept that; come to terms with: accept a loss
accept|E|accept responsibility|collocation|take responsibility
accept|E|accept an offer|collocation|agree to an offer
accept|E|accept that|complement|acknowledge a proposition
accept|E|acceptable to|complement|satisfactory to someone
accept|E|acceptance of|complement|agreement with or recognition of
accompany|N|accompaniment|accompaniments|C/U|music supporting a performance; something served or occurring with another thing
accompany|N|accompanist|accompanists|C|musician providing accompaniment
accompany|ADJ|accompanied||normally non-gradable|having someone or something alongside; participle separate
accompany|ADJ|accompanying||normally relational|provided or occurring together with something
accompany|ADJ|unaccompanied||normally non-gradable|without a companion or accompaniment
accompany|V|accompany|accompanies,accompanied,accompanied,accompanying||go with a person; provide musical accompaniment; occur together with an event or item
accompany|E|accompany someone|collocation|go somewhere with someone
accompany|E|accompanied by|complement|with a companion or accompanying thing
accompany|E|accompanying documents|collocation|documents supplied together with an item
accompany|E|piano accompaniment|collocation|supporting piano music
accompany|E|unaccompanied minor|collocation|child travelling without an adult
accurate|N|accuracy||usually U|correctness or precision
accurate|N|inaccuracy|inaccuracies|C/U|lack of accuracy; individual error
accurate|ADJ|accurate|more/most accurate|gradable|correct or precise
accurate|ADJ|inaccurate|more/most inaccurate|gradable|not correct or precise
accurate|ADV|accurately|more/most accurately|gradable|correctly or precisely
accurate|ADV|inaccurately|more/most inaccurately|gradable|incorrectly or imprecisely
accurate|E|accurate information|collocation|correct information
accurate|E|accurate estimate|collocation|estimate close to the true value
accurate|E|accuracy of|complement|correctness of something
accurate|E|with pinpoint accuracy|collocation|with very high precision
acknowledge|N|acknowledgement|acknowledgements|C/U; also acknowledgment|recognition; confirmation of receipt; expression of thanks
acknowledge|N|acknowledgment|acknowledgments|C/U; spelling variant|same senses as acknowledgement
acknowledge|ADJ|acknowledged||normally participial; sense-dependent|recognised or admitted
acknowledge|ADJ|acknowledging||participial modifier only where natural|expressing recognition
acknowledge|ADJ|unacknowledged||normally non-gradable|not recognised or credited
acknowledge|V|acknowledge|acknowledges,acknowledged,acknowledged,acknowledging||admit a fact or mistake; confirm receipt; recognise a contribution or person's presence
acknowledge|E|acknowledge a mistake|collocation|admit an error
acknowledge|E|acknowledge receipt|collocation|confirm something was received
acknowledge|E|acknowledge that|complement|admit or recognise a fact
acknowledge|E|acknowledgement of|complement|recognition of something
act|N|act|acts|C|action; law; section of a performance
act|N|action|actions|C/U|something done; process of taking steps
act|N|actor|actors|C|performer; participant in a process
act|N|actress|actresses|C|female actor; actor also gender-neutral
act|N|activity|activities|C/U|thing people do; state of being active
act|N|inactivity||U|lack of activity
act|N|inaction||U|failure to act
act|N|activism||U|action aimed at social or political change
act|N|activist|activists|C|person engaged in activism
act|N|overactivity||U; technical/contextual|excessive activity
act|N|proactivity||U; business register|initiative in anticipating needs
act|ADJ|active|more/most active|gradable in energetic sense|doing things; functioning; active voice as relational sense
act|ADJ|inactive|more/most inactive|gradable in inactivity sense|not active or functioning
act|ADJ|actionable||context-dependent|able to be acted on; legally actionable is separate sense
act|ADJ|proactive|more/most proactive|gradable|anticipating and acting before problems arise
act|ADV|actively|more/most actively|gradable|with active involvement
act|ADV|inactively||uncommon|in an inactive manner
act|ADV|proactively|more/most proactively|gradable|with initiative
act|V|act|acts,acted,acted,acting||do something: act responsibly; perform a role: act in a play; behave as: act as chair; take action based on: act on advice
act|E|take action|collocation|do something to address a problem
act|E|actively involved|collocation|participating actively
act|E|act on|prepositional verb|take action in response to
act|E|act as|complement|perform a role or function
act|E|take part in an activity|collocation|participate
act|E|active role|collocation|role involving participation
act|E|put on an act|idiom|pretend
act|E|in action|fixed expression|operating or performing
activate|N|activation|activations|C/U; technical C instances|process of making active
activate|N|deactivation|deactivations|C/U; technical C instances|process of making inactive
activate|N|reactivation|reactivations|C/U; technical C instances|process of making active again
activate|N|activator|activators|C; specialised|thing that activates something
activate|ADJ|activated||participial; separate from passive|made active
activate|ADJ|deactivated||participial|made inactive
activate|ADJ|reactivated||participial|made active again
activate|V|activate|activates,activated,activated,activating||make active: activate an account
activate|V|deactivate|deactivates,deactivated,deactivated,deactivating||make inactive: deactivate a device
activate|V|reactivate|reactivates,reactivated,reactivated,reactivating||make active again: reactivate an account
activate|E|activate an account|collocation|enable account functionality
react|N|reaction|reactions|C/U|response; chemical reaction
react|N|reactor|reactors|C; specialised|device where a reaction occurs
react|N|reactivity||U|tendency to react
react|ADJ|reactive|more/most reactive|gradable|responding to stimuli or changes
react|ADV|reactively||context-dependent|in a reactive manner
react|V|react|reacts,reacted,reacted,reacting||respond: react to a change; undergo chemical reaction: react with oxygen
react|E|react to|prepositional verb|respond to
react|E|chemical reaction|collocation|chemical transformation
interact|N|interaction|interactions|C/U|mutual influence or communication
interact|N|interactivity||U|capacity for interaction
interact|ADJ|interactive|more/most interactive|gradable|allowing mutual interaction
interact|ADV|interactively||context-dependent|in an interactive manner
interact|V|interact|interacts,interacted,interacted,interacting||communicate or affect one another: interact with others
interact|E|interact with|prepositional verb|communicate or influence mutually
interact|E|social interaction|collocation|communication or contact between people
enact|N|enactment|enactments|C/U|act of making law; performance or representation
enact|N|reenactment|reenactments|C/U; also re-enactment|recreation of an event
enact|V|enact|enacts,enacted,enacted,enacting||make into law: enact legislation; perform or portray a scene
enact|V|reenact|reenacts,reenacted,reenacted,reenacting|also re-enact with matching hyphenated inflections|recreate an event
enact|E|enact a law|collocation|pass a law
add|N|addition|additions|C/U|act of adding; something added
add|N|additive|additives|C|substance added to another substance
add|N|add-on|add-ons|C|extra feature or component
add|N|addend|addends|C; mathematical|number being added
add|ADJ|additional||normally relational|extra
add|ADJ|additive||technical; usually relational|involving addition or cumulative effects
add|ADJ|added||participial/relational|extra or introduced
add|ADV|additionally||sentence adverb|in addition
add|V|add|adds,added,added,adding||combine or include: add an ingredient; say further: add that; perform addition: add numbers
add|E|in addition to|fixed expression|as well as
add|E|add up|phrasal verb|calculate a total; make sense
add|E|add to|prepositional verb|increase or contribute to
add|E|add up to|phrasal-prepositional verb|amount to
add|E|add something to|complement|combine or introduce
add|E|added value|collocation|additional benefit or worth
admire|N|admiration||U|respect or approval
admire|N|admirer|admirers|C|person who admires
admire|N|admirability||U; uncommon|quality of being admirable
admire|ADJ|admirable|more/most admirable|gradable|deserving admiration
admire|ADJ|admiring|more/most admiring|gradable in attitude sense|showing admiration
admire|ADJ|admired||participial; degree via modifiers|regarded with admiration
admire|ADV|admirably|more/most admirably|gradable|in a praiseworthy way
admire|ADV|admiringly||manner|with admiration
admire|V|admire|admires,admired,admired,admiring||respect or approve of a person or work; look at something with pleasure
admire|E|admire someone for|complement|respect someone for a quality or action
admire|E|admire the way|complement|appreciate how something is done
admire|E|look on in admiration|collocation|watch with admiration
admit|N|admission|admissions|C/U|confession; entry; process of accepting people into an institution
admit|N|admittance||U|permission to enter
admit|N|admissibility||U; formal|quality of being legally or formally acceptable
admit|N|inadmissibility||U; formal|quality of not being admissible
admit|N|readmission|readmissions|C/U|admission again
admit|ADJ|admissible||formal; usually binary|acceptable under rules or law
admit|ADJ|inadmissible||formal; usually binary|not admissible
admit|ADJ|admitted||participial; separate from passive|acknowledged or allowed entry
admit|ADV|admittedly||sentence adverb|it must be admitted that
admit|V|admit|admits,admitted,admitted,admitting||confess: admit a mistake; allow entry: admit a patient; accept evidence: admit evidence
admit|V|readmit|readmits,readmitted,readmitted,readmitting||admit again: readmit a patient
admit|E|admit to doing|complement|confess to an action
admit|E|gain admission|collocation|obtain entry
admit|E|admit someone to|complement|allow someone into a place or institution
admit|E|admission to|complement|entry to
admit|E|admit that|complement|acknowledge a fact
adult|N|adult|adults|C|fully grown person or animal
adult|N|adulthood||U|stage of being an adult
adult|N|adulting||U; informal|doing ordinary adult responsibilities
adult|ADJ|adult||usually relational; gradable in mature sense|fully grown; intended for adults
adult|ADJ|adult-only||relational|restricted to adults
adult|V|adult|adults,adulted,adulted,adulting|informal; recognition/optional|perform adult responsibilities
adult|E|adult life|collocation|life as an adult
adult|E|reach adulthood|collocation|become an adult
adult|E|adult education|collocation|education for adults
advice|N|advice||U|recommendations or guidance
advice|N|adviser|advisers|C; also advisor|person giving advice
advice|N|advisor|advisors|C; spelling variant|person giving advice
advice|N|advisory|advisories|C; especially official US usage|official warning or notice
advice|N|advisability||U|quality of being advisable
advice|N|inadvisability||U|quality of being inadvisable
advice|ADJ|advisable|more/most advisable|gradable|sensible or recommended
advice|ADJ|inadvisable|more/most inadvisable|gradable|not recommended
advice|ADJ|advisory||relational|providing advice
advice|ADJ|ill-advised|more/most ill-advised|gradable|unwise
advice|ADJ|well-advised|better/best advised|context-dependent|wise to do something
advice|ADJ|unadvised||rare/formal; recognition only|without advice; not informed
advice|ADV|advisedly||formal|deliberately and after consideration
advice|V|advise|advises,advised,advised,advising||recommend action: advise a client to act; inform: advise someone of a change
advice|E|advise someone to|complement|recommend an action
advice|E|take advice|collocation|get or accept advice
advice|E|advise against|prepositional verb|recommend not doing something
advice|E|seek advice|collocation|ask for guidance
advice|E|follow advice|collocation|act according to guidance
advice|E|a piece of advice|countability construction|one recommendation
advice|E|advise on|prepositional verb|give guidance about a subject
advice|E|advise someone of|complement|inform someone about something
`.trim().split("\n").map(line=>line.split("|"));
export const verbSenseDrafts = [
 // base, sense/frame, valency, progressive active, passive, progressive passive
 ["enable","enable access","T",true,true,true],["enable","enable pupils to learn","T+inf",true,true,true],
 ["disable","disable a feature","T",true,true,true],["disable","cause impairment","T",true,true,true],
 ["incapacitate","incapacitate a person","T",true,true,true],
 ["accept","accept an offer","T",true,true,true],["accept","accept that a statement is true","clause",false,false,false],["accept","accept a loss","T",true,true,false],
 ["accompany","accompany a person","T",true,true,true],["accompany","accompany a singer","T",true,true,true],["accompany","occur with an event","T",false,true,false],
 ["acknowledge","acknowledge a mistake","T",true,true,true],["acknowledge","acknowledge receipt","T",true,true,true],["acknowledge","acknowledge that","clause",false,false,false],["acknowledge","acknowledge a contribution","T",true,true,true],
 ["act","act responsibly","I",true,false,false],["act","act in a play","I",true,false,false],["act","act as chair","I",true,false,false],["act","act on advice","PREP",true,false,false],["act","act a part","T",true,true,true],
 ["activate","activate an account","T",true,true,true],["deactivate","deactivate a device","T",true,true,true],["reactivate","reactivate an account","T",true,true,true],
 ["react","react to a change","PREP",true,false,false],["react","react with oxygen","PREP",true,false,false],["interact","interact with others","PREP",true,false,false],
 ["enact","enact a law","T",true,true,true],["enact","enact a scene","T",true,true,true],["reenact","reenact an event","T",true,true,true],
 ["add","add an ingredient","T",true,true,true],["add","add that","clause",true,false,false],["add","add numbers","T",true,true,true],
 ["admire","admire someone's character","T",false,true,false],["admire","admire a painting visually","T",true,true,true],
 ["admit","admit a mistake","T",true,true,true],["admit","admit a patient","T",true,true,true],["admit","admit evidence","T",true,true,true],["admit","admit that","clause",true,false,false],
 ["readmit","readmit a patient","T",true,true,true],["adult","perform adult responsibilities","I",true,false,false],
 ["advise","advise a client to act","T+inf",true,true,true],["advise","advise someone of a change","T",true,true,true],["advise","advise against doing","PREP",true,false,false]
].map(([base,frame,valency,activeProgressive,passive,passiveProgressive],i)=>({id:"p2-001-s"+(i+1),base,frame,valency,activeProgressive,passive,passiveProgressive,reviewStatus:"editorial_draft",rarePassiveApproved:[]}));
export const unresolved = [
 "No CEFR assignment to derived senses yet; exam levels are source metadata, not dictionary CEFR claims.",
 "Rows need stable lemma/sense identifiers, individual noun senses, pronunciation, explicit UK/US variants, attestation and register checks.",
 "Comparison alternatives, negative derivatives, specialised nouns, and phrase sense splitting still require detailed validation.",
 "Prepositional passives such as 'the advice was acted on' and clausal extraposition require separate patterns; false flags above block automatic generation, not all possible constructions.",
 "All rare passive approvals empty; each needs contextual review. No student exercise contexts or live integration in this checkpoint.",
 "Next: source group index 12 (zero-based) in family-database-a-f.json; do not expand beyond current B1/B2 inventory before this review is finished."
];
export function validateData(){
 const allowed=new Set(["N","ADJ","ADV","V","E"]);
 const seen=new Set(), familySet=new Set(Object.values(groupMap).flat());
 for(const r of rows){
   if(r.length!==(r[1]==="E"?5:6)||!familySet.has(r[0])||!allowed.has(r[1])||!r[2]||!r.at(-1))throw Error("Bad row: "+r.join("|"));
   const k=r.slice(0,3).join("|"); if(seen.has(k))throw Error("Duplicate row: "+k);seen.add(k);
   if(r[1]==="V"&&r[3].split(",").length!==4)throw Error("Bad principal parts: "+k);
 }
 for(const s of verbSenseDrafts)if(!rows.some(r=>r[1]==="V"&&r[2]===s.base)||s.passiveProgressive&&!s.passive)throw Error("Bad sense "+s.id);
 return {groups:metadata.reviewedGroupIds.length,rows:rows.length,verbSenses:verbSenseDrafts.length,structuralChecks:"passed"};
}
