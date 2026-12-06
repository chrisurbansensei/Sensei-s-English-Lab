// Master Lexicon full finite-tense construction engine; not wired into live Dojo.
// A form is not an exercise: sense review and contextual verification are mandatory.
export const TENSES=["present_simple","present_progressive","present_perfect","present_perfect_progressive","past_simple","past_progressive","past_perfect","past_perfect_progressive","future_simple","future_progressive","future_perfect","future_perfect_progressive"];
export const RARE=["present_perfect_progressive","past_perfect_progressive","future_progressive","future_perfect_progressive"];
export const PERSONS=["first_singular","second_singular","third_singular","first_plural","second_plural","third_plural"];
export function build(verb,sense,tense,voice,subject,person,type="affirmative",mode="dojo"){
 if(!["master","dojo"].includes(mode)||!TENSES.includes(tense)||!["active","passive"].includes(voice)||!PERSONS.includes(person)||!["affirmative","negative","question","negative_question"].includes(type)||!subject||!["verified","test_fixture"].includes(sense.reviewStatus))return null;
 const passive=voice==="passive", progressive=tense.includes("progressive"), rare=passive&&RARE.includes(tense);
 if(passive&&sense.passive!==true)return null;
 if(progressive&&(passive?sense.passiveProgressive:sense.activeProgressive)!==true)return null;
 if(rare&&(mode!=="master"||!sense.rarePassiveApproved?.includes(tense)))return null;
 const {base:b,third:s,past:p,participle:pp,ing}=verb;
 if(![b,s,p,pp,ing].every(x=>typeof x==="string"&&x))return null;
 const third=person==="third_singular",first=person==="first_singular",bp=first?"am":third?"is":"are",bt=first||third?"was":"were",hp=third?"has":"have";
 const active={
 present_simple:[b==="be"?bp:third?s:b],present_progressive:[bp,ing],present_perfect:[hp,pp],present_perfect_progressive:[hp,"been",ing],
 past_simple:[b==="be"?bt:p],past_progressive:[bt,ing],past_perfect:["had",pp],past_perfect_progressive:["had","been",ing],
 future_simple:["will",b],future_progressive:["will","be",ing],future_perfect:["will","have",pp],future_perfect_progressive:["will","have","been",ing]};
 const pv={
 present_simple:[bp,pp],present_progressive:[bp,"being",pp],present_perfect:[hp,"been",pp],present_perfect_progressive:[hp,"been","being",pp],
 past_simple:[bt,pp],past_progressive:[bt,"being",pp],past_perfect:["had","been",pp],past_perfect_progressive:["had","been","being",pp],
 future_simple:["will","be",pp],future_progressive:["will","be","being",pp],future_perfect:["will","have","been",pp],future_perfect_progressive:["will","have","been","being",pp]};
 let tokens=passive?pv[tense]:active[tense];
 const q=type==="question"||type==="negative_question",neg=type==="negative"||type==="negative_question";
 if(!passive&&b!=="be"&&["present_simple","past_simple"].includes(tense)&&(q||neg))tokens=[tense==="past_simple"?"did":third?"does":"do",b];
 const [aux,...rest]=tokens;
 return {tense,voice,person,type,rare,mode,verbPhrase:[aux,...(neg?["not"]:[]),...rest].join(" "),clause:(q?[aux,subject,...(neg?["not"]:[]),...rest]:[subject,aux,...(neg?["not"]:[]),...rest]).join(" "),reviewStatus:sense.reviewStatus,contextStatus:"requires_individual_review"};
}
export function selfTest(){
 const v={base:"repair",third:"repairs",past:"repaired",participle:"repaired",ing:"repairing"};
 const s={reviewStatus:"test_fixture",passive:true,activeProgressive:true,passiveProgressive:true,rarePassiveApproved:RARE};
 const fail=(ok,msg)=>{if(!ok)throw Error(msg)};
 const make=(t,voice="passive",mode="master",type="affirmative",person="third_singular",subject="it",sense=s)=>build(v,sense,t,voice,subject,person,type,mode);
 const expected=["it is repaired","it is being repaired","it has been repaired","it has been being repaired","it was repaired","it was being repaired","it had been repaired","it had been being repaired","it will be repaired","it will be being repaired","it will have been repaired","it will have been being repaired"];
 TENSES.forEach((t,i)=>fail(make(t).clause===expected[i],"passive "+t));
 const active=["it repairs","it is repairing","it has repaired","it has been repairing","it repaired","it was repairing","it had repaired","it had been repairing","it will repair","it will be repairing","it will have repaired","it will have been repairing"];
 TENSES.forEach((t,i)=>fail(make(t,"active").clause===active[i],"active "+t));
 for(const t of RARE){fail(!make(t,"passive","dojo"),"rare leaked");fail(!make(t,"passive","master","affirmative","third_singular","it",{...s,rarePassiveApproved:[]}),"unapproved rare leaked");}
 fail(make("present_simple","active","dojo","negative","third_singular","she").clause==="she does not repair","do support");
 fail(make("past_simple","active","dojo","question","third_plural","they").clause==="did they repair","past question");
 fail(make("past_progressive","passive","master","negative_question","third_plural","they").clause==="were they not being repaired","negative question agreement");
 fail(!make("present_simple","passive","master","affirmative","third_singular","it",{...s,passive:false}),"intransitive passive");
 fail(!make("present_progressive","active","master","affirmative","third_singular","it",{...s,activeProgressive:false}),"stative progressive");
 fail(!make("present_progressive","passive","master","affirmative","third_singular","it",{...s,passiveProgressive:false}),"passive progressive filter");
 fail(!make("present_simple","passive","master","affirmative","third_singular","it",{...s,reviewStatus:"editorial_draft"}),"draft sense leaked");
 let master=0,dojo=0;for(const t of TENSES)for(const voice of ["active","passive"])for(const person of PERSONS)for(const type of ["affirmative","negative","question","negative_question"]){fail(!!make(t,voice,"master",type,person,"subject"),"master missing");master++;if(make(t,voice,"dojo",type,person,"subject"))dojo++;}
 fail(master===576&&dojo===480,"matrix count");
 return {active:12,passive:12,rarePassive:4,masterFixtureCombinations:master,dojoFixtureCombinations:dojo,passed:true};
}
