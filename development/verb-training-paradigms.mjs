// Draft grammar construction library. Not loaded by the current live game.
// Only reviewed sense-level records are eligible; no automatic passive/continuous generation for unreviewed verbs.
// Four uncommon passive constructions are deliberately excluded rather than generated or counted.
export const ACTIVE=["present_simple","present_progressive","present_perfect","present_perfect_progressive","past_simple","past_progressive","past_perfect","past_perfect_progressive","future_simple","future_progressive","future_perfect","future_perfect_progressive"];
export const EXCLUDED=["present_perfect_progressive","past_perfect_progressive","future_progressive","future_perfect_progressive"];
export const PASSIVE=ACTIVE.filter(x=>!EXCLUDED.includes(x));
export function buildVerbConstruction(verb,sense,tenseAspect,voice,subject,person,sentenceType="affirmative"){
 if(!["active","passive"].includes(voice)||!ACTIVE.includes(tenseAspect))return null;
 if(voice==="passive"&&(!PASSIVE.includes(tenseAspect)||sense.passiveAllowed!==true))return null;
 if(tenseAspect.includes("progressive")&&sense.progressiveAllowed!==true)return null;
 if(sense.reviewStatus!=="verified"&&sense.reviewStatus!=="test_fixture")return null;
 if(!["first_singular","second_singular","third_singular","first_plural","second_plural","third_plural"].includes(person))return null;
 if(!["affirmative","negative","question","negative_question"].includes(sentenceType))return null;
 const third=person==="third_singular", first=person==="first_singular", single=first||third;
 const b=verb.base, p=verb.pastSimple?.[0], pp=verb.pastParticiple?.[0], ing=verb.presentParticiple?.[0], s=verb.thirdPersonSingular?.[0];
 if(![b,p,pp,ing,s].every(x=>typeof x==="string"&&x))return null;
 const bePresent=first?"am":third?"is":"are", bePast=single?"was":"were", havePresent=third?"has":"have", doPresent=third?"does":"do";
 let tokens=[], lexicalSimple=false;
 if(voice==="active"){
  switch(tenseAspect){
   case "present_simple":tokens=[b==="be"?bePresent:third?s:b];lexicalSimple=b!=="be";break;
   case "present_progressive":tokens=[bePresent,ing];break;
   case "present_perfect":tokens=[havePresent,pp];break;
   case "present_perfect_progressive":tokens=[havePresent,"been",ing];break;
   case "past_simple":tokens=[b==="be"?bePast:p];lexicalSimple=b!=="be";break;
   case "past_progressive":tokens=[bePast,ing];break;
   case "past_perfect":tokens=["had",pp];break;
   case "past_perfect_progressive":tokens=["had","been",ing];break;
   case "future_simple":tokens=["will",b];break;
   case "future_progressive":tokens=["will","be",ing];break;
   case "future_perfect":tokens=["will","have",pp];break;
   case "future_perfect_progressive":tokens=["will","have","been",ing];break;
  }
 }else{
  switch(tenseAspect){
   case "present_simple":tokens=[bePresent,pp];break;
   case "present_progressive":tokens=[bePresent,"being",pp];break;
   case "present_perfect":tokens=[havePresent,"been",pp];break;
   case "past_simple":tokens=[bePast,pp];break;
   case "past_progressive":tokens=[bePast,"being",pp];break;
   case "past_perfect":tokens=["had","been",pp];break;
   case "future_simple":tokens=["will","be",pp];break;
   case "future_perfect":tokens=["will","have","been",pp];break;
  }
 }
 if(!tokens.length)return null;
 if(lexicalSimple&&sentenceType!=="affirmative")tokens=[tenseAspect==="past_simple"?"did":doPresent,b];
 const question=sentenceType==="question"||sentenceType==="negative_question";
 const negative=sentenceType==="negative"||sentenceType==="negative_question";
 const words=question?[tokens[0],subject,...(negative?["not"]:[]),...tokens.slice(1)]:[subject,tokens[0],...(negative?["not"]:[]),...tokens.slice(1)];
 return {tenseAspect,voice,person,sentenceType,subject,verbPhrase:negative?[tokens[0],"not",...tokens.slice(1)].join(" "):tokens.join(" "),clause:words.join(" "),question,reviewStatus:sense.reviewStatus};
}
export function allowedTensesForSense(sense,voice){
 return (voice==="passive"?PASSIVE:voice==="active"?ACTIVE:[]).filter(t=>(voice!=="passive"||sense.passiveAllowed===true)&&(!t.includes("progressive")||sense.progressiveAllowed===true)&&(sense.reviewStatus==="verified"||sense.reviewStatus==="test_fixture"));
}
export function selfTest(){
 const write={base:"write",thirdPersonSingular:["writes"],pastSimple:["wrote"],pastParticiple:["written"],presentParticiple:["writing"]};
 const be={base:"be",thirdPersonSingular:["is"],pastSimple:["was","were"],pastParticiple:["been"],presentParticiple:["being"]};
 const eligible={reviewStatus:"test_fixture",passiveAllowed:true,progressiveAllowed:true};
 const stative={reviewStatus:"test_fixture",passiveAllowed:false,progressiveAllowed:false};
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const make=(v,t,voice="active",subject="she",person="third_singular",sentenceType="affirmative",sense=eligible)=>buildVerbConstruction(v,sense,t,voice,subject,person,sentenceType);
 assert(allowedTensesForSense(eligible,"active").length===12,"12 active");
 assert(allowedTensesForSense(eligible,"passive").length===8,"8 passive");
 for(const t of EXCLUDED)assert(make(write,t,"passive")===null,"excluded passive "+t);
 assert(make(write,"present_simple","passive","it","third_singular","affirmative",stative)===null,"intransitive passive blocked");
 assert(make(write,"present_progressive","active","she","third_singular","affirmative",stative)===null,"stative progressive blocked");
 assert(make(write,"present_simple","active","she","third_singular","negative").clause==="she does not write","do support");
 assert(make(write,"past_simple","active","they","third_plural","question").clause==="did they write","past interrogative");
 assert(make(write,"future_perfect","passive","it","third_singular","negative").clause==="it will not have been written","future perfect passive negative");
 assert(make(write,"past_progressive","passive","they","third_plural").clause==="they were being written","passive agreement");
 assert(make(write,"present_perfect_progressive").clause==="she has been writing","active perfect progressive");
 assert(make(be,"past_simple","active","they","third_plural").clause==="they were","be past agreement");
 assert(make(be,"present_simple","active","I","first_singular","negative").clause==="I am not","be negative");
 assert(make(be,"present_simple","active","she","third_singular","question").clause==="is she","be question");
 assert(make(write,"present_simple","active","she","third_singular","affirmative",{reviewStatus:"unreviewed"})===null,"unreviewed sense blocked");
 let generated=0;for(const voice of ["active","passive"])for(const t of allowedTensesForSense(eligible,voice))for(const person of ["first_singular","second_singular","third_singular","first_plural","second_plural","third_plural"])for(const sentenceType of ["affirmative","negative","question","negative_question"]){assert(make(write,t,voice,"subject",person,sentenceType)!==null,"eligible construction missing");generated++}
 return {active:12,passive:8,excluded:EXCLUDED.length,fixtureCombinations:generated,passed:true};
}
