import {test,expect} from "vitest";
import {lessons,questions} from "../data/content";
import {releaseStatus,validReview,validRule,hasReview} from "../lib/release-governance";
test("draft material never passes the approval gate",()=>{
 expect(releaseStatus().find(m=>m.name==="Approved lessons")!.n).toBeLessThanOrEqual(lessons.filter(l=>l.status==="approved").length);
 expect(releaseStatus().find(m=>m.name==="Approved MCQs")!.n).toBeLessThanOrEqual(questions.filter(q=>q.status==="approved").length);
 expect(hasReview("lesson","not-a-real-lesson")).toBe(false);
});
test("incomplete approval and verification records are rejected",()=>{
 expect(validReview({kind:"lesson",id:"example",reviewer:"",qualification:"",reviewDate:"not-a-date",sourceEvidence:"",recordReference:"",decision:"approved"})).toBe(false);
 expect(validRule({key:"negative-marking",sourceUrl:"not-a-url",applicableCohort:"",verifiedDate:"invalid",verifiedBy:"",recordReference:""})).toBe(false);
});
