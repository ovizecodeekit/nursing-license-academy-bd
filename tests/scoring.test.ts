import {describe,it,expect} from "vitest";
import {scoreAttempt,remainingSeconds,shuffle,createStudyPlan} from "../lib/scoring";
import {subjects,target} from "../data/curriculum";
import {lessons,questions,cards} from "../data/content";
import {hasReview} from "../lib/release-governance";
import {diagrams} from "../data/diagrams";
describe("content integrity",()=>{
 it("preserves curriculum targets",()=>{expect(target.lessons).toBe(265);expect(target.questions).toBe(4000);expect(new Set(subjects.map(s=>s.id)).size).toBe(subjects.length)});
 it("validates lesson metadata",()=>{expect(new Set(lessons.map(l=>l.id)).size).toBe(lessons.length);for(const l of lessons){expect(subjects.some(s=>s.id===l.subject)).toBe(true);expect(l.references.length).toBeGreaterThan(0);expect(l.sections.every(s=>s.bn&&s.body)).toBe(true);expect(["draft","approved"]).toContain(l.status);if(l.status==="approved")expect(hasReview("lesson",l.id)).toBe(true)}});
 it("has distinct question IDs and stems and valid correct option",()=>{expect(new Set(questions.map(q=>q.id)).size).toBe(questions.length);expect(new Set(questions.map(q=>q.prompt.toLowerCase())).size).toBe(questions.length);for(const q of questions){expect(q.options.length).toBe(4);expect(q.correct).toBeGreaterThanOrEqual(0);expect(q.correct).toBeLessThan(4);expect(lessons.some(l=>l.id===q.lesson&&l.subject===q.subject)).toBe(true);expect(q.bn.length).toBeGreaterThan(0);if(q.status==="approved")expect(hasReview("question",q.id)).toBe(true)}});
 it("has a draft lesson for every planned module and a concept diagram for each",()=>{expect(subjects.every(s=>lessons.some(l=>l.subject===s.id))).toBe(true);expect(lessons.every(l=>diagrams[l.id]?.nodes.length>=2)).toBe(true)});
 it("has unique cards",()=>expect(new Set(cards.map(c=>c.id)).size).toBe(cards.length));
});
describe("exam engine",()=>{
 const qs=questions.slice(0,3);
 it("scores answered and unanswered",()=>{const s=scoreAttempt(qs,{[qs[0].id]:qs[0].correct,[qs[1].id]:(qs[1].correct+1)%4},.25);expect(s.correct).toBe(1);expect(s.incorrect).toBe(1);expect(s.unanswered).toBe(1);expect(s.score).toBe(.75);expect(s.percent).toBe(25)});
 it("guards empty and invalid penalty",()=>{expect(scoreAttempt([],{}).percent).toBe(0);expect(()=>scoreAttempt(qs,{},-1)).toThrow()});
 it("uses expiry as source of truth",()=>{expect(remainingSeconds(10000,9001)).toBe(1);expect(remainingSeconds(10000,10000)).toBe(0);expect(remainingSeconds(10000,15000)).toBe(0)});
 it("shuffles without mutating original",()=>{const x=[1,2,3,4];const y=shuffle(x,()=>0);expect(x).toEqual([1,2,3,4]);expect([...y].sort()).toEqual(x);expect(y).not.toEqual(x)});
 it("creates a rotating and bounded study plan",()=>{const plan=createStudyPlan(3,2,["a","b"]);expect(plan.map(d=>d.topic)).toEqual(["a","b","a"]);expect(plan[0].learning+plan[0].practice+plan[0].mock+plan[0].revision).toBe(120);expect(()=>createStudyPlan(0,2,["a"])).toThrow()});
});

