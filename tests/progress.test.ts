import {describe,it,expect} from "vitest";
import {parseProgress,isValidProgress} from "../lib/progress-validation";
import {questions,lessons} from "../data/content";
import type {Progress} from "../lib/store";
const q=questions[0];const l=lessons[0];
function sample():Progress{return{version:1,completed:[l.id],bookmarks:["question:"+q.id],attempts:[],session:{id:"example",questionIds:[q.id],answers:{[q.id]:2},checked:[],flagged:[q.id],index:0,startedAt:1000,expiresAt:2000,mode:"mock",penalty:0,threshold:60,optionOrder:{[q.id]:[2,0,1,3]}},theme:"dark",bangla:true,reviewedCards:[],plan:{days:2,hours:3,topics:[l.subject],done:[1]}}}
describe("local progress backup",()=>{
 it("round trips progress and a timed session",()=>expect(parseProgress(JSON.stringify(sample()))).toEqual(sample()));
 it("rejects bad JSON, unsupported versions and invalid shapes",()=>{expect(()=>parseProgress("broken")).toThrow();expect(isValidProgress({...sample(),version:2})).toBe(false);expect(isValidProgress({...sample(),completed:null})).toBe(false)});
 it("rejects unknown question ids and malformed option ordering",()=>{const x=sample();x.session!.questionIds=["invalid"];expect(isValidProgress(x)).toBe(false);const y=sample();y.session!.optionOrder[q.id]=[0,1,1,3];expect(isValidProgress(y)).toBe(false)});
 it("rejects malformed study plans and answers",()=>{const x=sample();x.plan!.days=0;expect(isValidProgress(x)).toBe(false);const y=sample();y.session!.answers[q.id]=5;expect(isValidProgress(y)).toBe(false)});
});
