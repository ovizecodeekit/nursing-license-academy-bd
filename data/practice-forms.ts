import {questions} from "./content";
import {subjects} from "./curriculum";
import {shuffle} from "../lib/scoring";
export type PracticeForm={id:string;title:string;questionIds:string[];minutes:number;status:"draft"};
// Deterministic draft forms: stable across reloads and builds while question IDs are unchanged.
// These are balanced editorial practice sessions, not a BNMC question weighting or approved mocks.
function seeded(seed:number){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
export const practiceForms:PracticeForm[]=Array.from({length:20},(_,i)=>{
 const random=seeded(713+i*379);
 const groups=shuffle(subjects.filter(s=>!s.supplementary).map(s=>shuffle(questions.filter(q=>q.subject===s.id).map(q=>q.id),random)).filter(g=>g.length),random);
 const ids:string[]=[];
 while(ids.length<100&&groups.some(g=>g.length)){
  for(const g of groups){if(g.length&&ids.length<100)ids.push(g.shift()!)}
 }
 return{id:"draft-form-"+String(i+1).padStart(2,"0"),title:"Mixed practice form "+String(i+1).padStart(2,"0"),questionIds:shuffle(ids,random),minutes:100,status:"draft"};
});
