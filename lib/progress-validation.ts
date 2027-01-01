import type {Progress,Attempt,Session,Plan} from "./store";
import {questions,lessons,cards} from "../data/content";
import {subjects} from "../data/curriculum";
const qids=new Set(questions.map(q=>q.id));
const lids=new Set(lessons.map(l=>l.id));
const cids=new Set(cards.map(c=>c.id));
const sids=new Set(subjects.map(s=>s.id));
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
const number=(v:unknown,min:number,max=Number.MAX_SAFE_INTEGER):v is number=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max;
const integer=(v:unknown,min:number,max:number):v is number=>number(v,min,max)&&Number.isInteger(v);
const ids=(v:unknown,valid:Set<string>):v is string[]=>Array.isArray(v)&&v.length<=valid.size&&v.every(x=>typeof x==="string"&&valid.has(x))&&new Set(v).size===v.length;
const bool=(v:unknown):v is boolean=>typeof v==="boolean";
const bookmarks=new Set([...lessons.map(l=>"lesson:"+l.id),...questions.map(q=>"question:"+q.id)]);
function base(v:unknown):v is Omit<Attempt,"finishedAt"> & Record<string,unknown>{
 if(!object(v)||typeof v.id!=="string"||v.id.length<1||v.id.length>100||!ids(v.questionIds,qids)||v.questionIds.length===0||!object(v.answers))return false;
 const allowed=new Set(v.questionIds);
 return Object.entries(v.answers).every(([k,val])=>allowed.has(k)&&integer(val,0,3))&&number(v.startedAt,0)&&
 (v.expiresAt===undefined||number(v.expiresAt,v.startedAt))&&(v.mode==="practice"||v.mode==="mock")&&
 (v.mode!=="mock"||v.expiresAt!==undefined)&&number(v.penalty,0,1)&&number(v.threshold,0,100);
}
function attempt(v:unknown):v is Attempt{
 return base(v)&&object(v)&&number(v.finishedAt,v.startedAt);
}
function session(v:unknown):v is Session{
 if(!base(v)||!object(v))return false;
 const allowed=new Set(v.questionIds);
 if(!ids(v.checked,allowed)||!ids(v.flagged,allowed)||!integer(v.index,0,v.questionIds.length-1)||!object(v.optionOrder))return false;
 const orders=v.optionOrder;
 return v.questionIds.every(id=>{const order=orders[id];return Array.isArray(order)&&order.length===4&&new Set(order).size===4&&order.every(x=>integer(x,0,3));});
}
function plan(v:unknown):v is Plan{
 return object(v)&&integer(v.days,1,180)&&number(v.hours,.5,12)&&ids(v.topics,sids)&&v.topics.length>0&&Array.isArray(v.done)&&v.done.every(x=>integer(x,1,Number(v.days)))&&new Set(v.done).size===v.done.length;
}
export function isValidProgress(v:unknown):v is Progress{
 return object(v)&&v.version===1&&ids(v.completed,lids)&&ids(v.bookmarks,bookmarks)&&Array.isArray(v.attempts)&&v.attempts.length<=200&&v.attempts.every(attempt)&&new Set(v.attempts.map(a=>a.id)).size===v.attempts.length&&(v.session===null||session(v.session))&&(v.theme==="light"||v.theme==="dark")&&bool(v.bangla)&&ids(v.reviewedCards,cids)&&(v.plan===null||plan(v.plan));
}
export function parseProgress(json:string):Progress{
 if(json.length>5_000_000)throw new Error("Backup is too large.");
 const value:unknown=JSON.parse(json);
 if(!isValidProgress(value))throw new Error("Invalid or incompatible Nursing License Academy BD backup.");
 return value;
}
