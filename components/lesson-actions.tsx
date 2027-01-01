"use client";
import {Bookmark,CheckCircle2, Circle} from "lucide-react";
import {useProgress,toggleItem} from "@/lib/store";
export function Bangla({children}:{children:React.ReactNode}){const p=useProgress();if(!p.bangla)return null;return <div className="bangla" lang="bn">{children}</div>}
export function LessonActions({id}:{id:string}){const p=useProgress();const done=p.completed.includes(id),saved=p.bookmarks.includes("lesson:"+id);return <div className="actions"><button className={"btn "+(done?"primary":"secondary")} onClick={()=>toggleItem("completed",id)}>{done?<CheckCircle2 size={16}/>:<Circle size={16}/>} {done?"Completed":"Mark complete"}</button><button className="btn secondary" onClick={()=>toggleItem("bookmarks","lesson:"+id)}><Bookmark size={16} fill={saved?"currentColor":"none"}/> {saved?"Bookmarked":"Bookmark"}</button></div>}
