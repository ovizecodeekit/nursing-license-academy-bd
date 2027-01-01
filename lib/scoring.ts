import type { Question } from "../data/content";
export type Answers=Record<string,number>;
export function scoreAttempt(qs:Pick<Question,"id"|"correct"|"subject">[],answers:Answers,penalty=0){
 if(!Number.isFinite(penalty)||penalty<0) throw new Error("Invalid penalty");
 let correct=0,incorrect=0,unanswered=0;
 const bySubject:Record<string,{correct:number;total:number;attempted:number}>={};
 for(const q of qs){
  const s=bySubject[q.subject]??={correct:0,total:0,attempted:0};s.total++;
  if(answers[q.id]===undefined){unanswered++;continue;}
  s.attempted++;if(answers[q.id]===q.correct){correct++;s.correct++;}else incorrect++;
 }
 const total=qs.length; const score=correct-incorrect*penalty;
 return {correct,incorrect,unanswered,total,score,percent:total?score/total*100:0,bySubject};
}
export function remainingSeconds(expiresAt:number,now=Date.now()){return Math.max(0,Math.ceil((expiresAt-now)/1000));}
export function shuffle<T>(items:T[], random=Math.random):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function createStudyPlan(days:number,hours:number,topics:string[]){ if(!Number.isInteger(days)||days<1||days>180||!Number.isFinite(hours)||hours<.5||hours>12||!topics.length)throw new Error("Invalid study plan"); return Array.from({length:days},(_,i)=>({day:i+1,topic:topics[i%topics.length],learning:Math.round(hours*60*.4),practice:Math.round(hours*60*.35),mock:Math.round(hours*60*.15),revision:Math.round(hours*60*.1)}));}
