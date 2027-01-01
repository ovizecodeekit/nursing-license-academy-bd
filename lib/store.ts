"use client";
import { useSyncExternalStore } from "react";
import {parseProgress} from "./progress-validation";
import type { Answers } from "./scoring";
export type Attempt={id:string;questionIds:string[];answers:Answers;startedAt:number;expiresAt?:number;finishedAt:number;mode:"practice"|"mock";penalty:number;threshold:number};
export type Session={id:string;questionIds:string[];answers:Answers;checked:string[];flagged:string[];index:number;startedAt:number;expiresAt?:number;mode:"practice"|"mock";penalty:number;threshold:number;optionOrder:Record<string,number[]>};
export type Plan={days:number;hours:number;topics:string[];done:number[]};
export type Progress={version:1;completed:string[];bookmarks:string[];attempts:Attempt[];session:Session|null;theme:"light"|"dark";bangla:boolean;reviewedCards:string[];plan:Plan|null};
const KEY="nursing-academy:v1";
const initial:Progress={version:1,completed:[],bookmarks:[],attempts:[],session:null,theme:"light",bangla:true,reviewedCards:[],plan:null};
let snapshot:Progress=initial;
let loaded=false;
const listeners=new Set<()=>void>();
function load(){
 if(typeof window==="undefined"||loaded)return;loaded=true;
 try{const saved=window.localStorage.getItem(KEY);if(saved){snapshot=parseProgress(saved);}}catch{/* fall back to memory */}
}
export function getProgress(){load();return snapshot;}
function subscribe(fn:()=>void){load();listeners.add(fn);return()=>listeners.delete(fn);}
export function useProgress(){return useSyncExternalStore(subscribe,getProgress,()=>initial);}
export function updateProgress(fn:(p:Progress)=>Progress){
 load();snapshot=fn(snapshot);try{localStorage.setItem(KEY,JSON.stringify(snapshot));}catch{/* memory mode */}listeners.forEach(fn=>fn());
}
export function toggleItem(field:"completed"|"bookmarks"|"reviewedCards",id:string){updateProgress(p=>({...p,[field]:p[field].includes(id)?p[field].filter(x=>x!==id):[...p[field],id]}));}
export function restoreProgress(json:string){const restored=parseProgress(json);updateProgress(()=>restored);}
export function resetProgress(){updateProgress(()=>({...initial}));}
export function finishSession(id:string){
 updateProgress(p=>{const s=p.session;if(!s||s.id!==id)return p;const attempt:Attempt={id:s.id,mode:s.mode,questionIds:s.questionIds,answers:s.answers,startedAt:s.startedAt,expiresAt:s.expiresAt,finishedAt:Date.now(),penalty:s.penalty,threshold:s.threshold};return{...p,session:null,attempts:[attempt,...p.attempts.filter(a=>a.id!==id)].slice(0,200)}});
}
