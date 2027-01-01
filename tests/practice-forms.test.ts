import {test,expect} from "vitest";
import {practiceForms} from "../data/practice-forms";
import {questions} from "../data/content";
test("20 stable draft forms have distinct questions and broad subject coverage",()=>{
 expect(practiceForms).toHaveLength(20);
 expect(new Set(practiceForms.map(f=>f.id)).size).toBe(20);
 expect(new Set(practiceForms.map(f=>f.questionIds.join(","))).size).toBe(20);
 for(const f of practiceForms){
  expect(f.status).toBe("draft");expect(f.questionIds.length).toBe(100);
  expect(new Set(f.questionIds).size).toBe(100);
  const found=f.questionIds.map(id=>questions.find(q=>q.id===id));
  expect(found.every(Boolean)).toBe(true);
  expect(new Set(found.map(q=>q?.subject)).size).toBe(25);
 }
});
