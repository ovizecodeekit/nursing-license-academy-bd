import {test,expect} from "vitest";
import {lessons,questions,cards} from "../data/content";
import {target} from "../data/curriculum";
test("full V1 approved content gate",()=>{
 const approvedLessons=lessons.filter(l=>l.status==="approved").length;
 const approvedQuestions=questions.filter(q=>q.status==="approved").length;
 expect.soft(approvedLessons).toBeGreaterThanOrEqual(target.lessons);
 expect.soft(approvedQuestions).toBeGreaterThanOrEqual(target.questions);
 expect.soft(cards.length).toBeGreaterThanOrEqual(target.flashcards);
 // These additional external requirements are recorded in docs/RELEASE.md and must be
 // verified before any official release. A passing content count gate is not sufficient.
});
