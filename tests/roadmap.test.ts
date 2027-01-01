import {test,expect} from "vitest";
import {plannedTopics} from "../data/roadmap";
import {subjects,target} from "../data/curriculum";
import {lessons} from "../data/content";
test("accounts for every curriculum lesson slot without representing upcoming topics as published",()=>{
 expect(Object.keys(plannedTopics).sort()).toEqual(subjects.map(s=>s.id).sort());
 for(const s of subjects){
  const current=lessons.filter(l=>l.subject===s.id);
  expect(current.length+plannedTopics[s.id].length,s.id).toBe(s.lessons);
 }
 expect(lessons.length+Object.values(plannedTopics).flat().length).toBe(target.lessons);
});
