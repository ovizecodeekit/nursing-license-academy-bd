import {lessons,questions,cards} from "../data/content";
import {target} from "../data/curriculum";
import {reviewRecords,officialRules,reviewedIllustrations,approvedMockForms,type ReviewRecord,type OfficialRuleRecord} from "../data/release-manifest";
const date=(s:string)=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const unique=<T extends {id:string}>(items:T[])=>Array.from(new Map(items.map(i=>[i.id,i])).values());
const text=(s:string)=>typeof s==="string"&&s.trim().length>0;
const url=(s:string)=>{try{return new URL(s).protocol==="https:"}catch{return false}};
export const requiredRules:OfficialRuleRecord["key"][]=["curriculum-edition","exam-blueprint","question-count","time-limit","scoring","pass-threshold","negative-marking","eligibility","past-paper-permission"];
export function validReview(r:ReviewRecord){return r.decision==="approved"&&[r.id,r.reviewer,r.qualification,r.sourceEvidence,r.recordReference].every(text)&&date(r.reviewDate);}
export function validRule(r:OfficialRuleRecord){return requiredRules.includes(r.key)&&url(r.sourceUrl)&&[r.applicableCohort,r.verifiedBy,r.recordReference].every(text)&&date(r.verifiedDate);}
export function hasReview(kind:ReviewRecord["kind"],id:string){return reviewRecords.some(r=>r.kind===kind&&r.id===id&&validReview(r));}
export function releaseStatus(){
 const approvedLessons=lessons.filter(l=>l.status==="approved"&&hasReview("lesson",l.id));
 const approvedQuestions=questions.filter(q=>q.status==="approved"&&hasReview("question",q.id)&&approvedLessons.some(l=>l.id===q.lesson));
 const reviewedCards=cards.filter(c=>hasReview("flashcard",c.id));
 const illustrations=unique(reviewedIllustrations).filter(i=>approvedLessons.some(l=>l.id===i.lessonId)&&[i.file,i.alt,i.license].every(text)&&hasReview("illustration",i.id));
 const rules=requiredRules.filter(k=>officialRules.some(r=>r.key===k&&validRule(r)));
 const mocks=unique(approvedMockForms).filter(m=>m.questionIds.length>0&&new Set(m.questionIds).size===m.questionIds.length&&m.questionIds.every(id=>approvedQuestions.some(q=>q.id===id))&&officialRules.some(r=>r.key==="exam-blueprint"&&r.recordReference===m.officialRuleRecord&&validRule(r))&&hasReview("mock",m.id));
 return [{name:"Approved lessons",n:approvedLessons.length,t:target.lessons},{name:"Approved MCQs",n:approvedQuestions.length,t:target.questions},{name:"Reviewed flashcards",n:reviewedCards.length,t:target.flashcards},{name:"Reviewed illustrations",n:illustrations.length,t:target.illustrations},{name:"Approved mock exams",n:mocks.length,t:target.mocks},{name:"Verified official requirement records",n:rules.length,t:requiredRules.length}];
}
