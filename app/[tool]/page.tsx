import {notFound} from "next/navigation";
import Link from "next/link";
import {Practice,Dashboard,History,Flashcards,Bookmarks,Planner,Settings,QuestionBank,SearchPage,ReleaseStatus} from "@/components/study-tools";
import {bnmcDocuments} from "@/data/bnmc-sources";
import {lessons} from "@/data/content";
const names:Record<string,string>={"practice":"MCQ Practice","mock-exams":"Mock Examinations","dashboard":"Dashboard","history":"History","flashcards":"Flashcards","bookmarks":"Bookmarks","study-plan":"Study Planner","settings":"Settings","question-bank":"Question Bank","search":"Search","about":"About","references":"References and Review","previous-questions":"Previous Examination Papers","normal-values":"Normal Values","drug-reference":"Drug Reference","privacy":"Privacy","terms":"Terms","disclaimer":"Disclaimer","report-error":"Report an Error"};
export function generateStaticParams(){return Object.keys(names).map(tool=>({tool}))}
export async function generateMetadata({params}:{params:Promise<{tool:string}>}){return{title:names[(await params).tool]??"Study tool"}}
export default async function ToolPage({params}:{params:Promise<{tool:string}>}){const {tool}=await params;if(!names[tool])notFound();switch(tool){
 case"practice":return <Practice mode="practice"/>;
 case"mock-exams":return <Practice mode="mock"/>;
 case"dashboard":return <Dashboard/>;
 case"history":return <History/>;
 case"flashcards":return <Flashcards/>;
 case"bookmarks":return <Bookmarks/>;
 case"study-plan":return <Planner/>;
 case"settings":return <Settings/>;
 case"question-bank":return <QuestionBank/>;
 case"search":return <SearchPage/>;
 }
 return <div className="page"><h1>{names[tool]}</h1>
 {tool==="about"&&<><p className="lead">Nursing License Academy BD is an independent, free bilingual BSc Nursing licensing preparation project.</p><p>No account is required. Content is maintained in GitHub, with local progress stored in your browser. This development preview is not a complete or clinically approved education platform.</p><ReleaseStatus/></>}
 {tool==="references"&&<><p className="lead">Source register and content review status.</p><div className="panel"><h2>BNMC documents</h2>{bnmcDocuments.map(d=><div className="reference-document" key={d.url}><h3><a href={d.url} target="_blank" rel="noreferrer">{d.title} ↗</a></h3><small>{d.classification}</small><p>{d.note}</p></div>)}<p>Use the current notice for your own examination sitting. The site does not apply academic examination marks to licensing practice.</p><h2>Learning references</h2><ul>{Array.from(new Map(lessons.flatMap(l=>l.references).map(r=>[r.url,r])).values()).map(r=><li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.title} ↗</a></li>)}</ul><p>Qualified clinical reviewer: not assigned. Review dates: pending. Draft source links require verification before approval.</p></div><ReleaseStatus/></>}
 {tool==="previous-questions"&&<div className="empty"><h2>No verified papers available yet</h2><p>Authentic papers will only appear after the programme, year, wording, source and permissions are established. Original practice questions are separated from past papers.</p><Link className="btn primary" href="/question-bank/">Browse original practice</Link></div>}
 {(tool==="normal-values"||tool==="drug-reference")&&<div className="empty"><h2>Clinical reference pending review</h2><p>References require verified source documents, population and context, units, cautions and qualified clinical approval before publication. No unreviewed treatment or dosage guidance is displayed.</p><Link className="btn secondary" href="/references/">View reference status</Link></div>}
 {tool==="privacy"&&<><p>There is no account, database or server-side student profile. Progress, attempts, bookmarks, preferences and study plans are stored in local storage in your browser. Clearing browser data removes progress. Other users of the same browser may access it.</p><p>Hosting services may collect normal service logs. No analytics tracking has been configured by the application. Export, restore or reset your local data in <Link href="/settings/">Settings</Link>.</p></>}
 {tool==="terms"&&<><p>Use this website for education and personal revision. Content is not an official exam paper unless explicitly verified and identified. Do not use it as individual patient-care advice.</p><p>The material is in development; it does not guarantee licensing success. Official rules and guidance take precedence.</p></>}
 {tool==="disclaimer"&&<><p>Nursing License Academy BD is an independent educational platform for nursing licensing examination preparation. It is not affiliated with or endorsed by the Bangladesh Nursing and Midwifery Council (BNMC).</p><p>Educational content is not a substitute for professional clinical judgment, institutional protocols or official examination notices. Draft materials are not professionally reviewed. Practice exam settings are not official.</p></>}
 {tool==="report-error"&&<><p>Report a content issue through the project&apos;s GitHub issue tracker. Include the page URL, relevant section, source and suggested correction. Do not include personal medical or patient-identifying information.</p><a className="btn primary" href="https://github.com/ovizecodeekit/nursing-license-academy-bd/issues" target="_blank" rel="noreferrer">Open GitHub issues ↗</a></>}
 </div>
}
