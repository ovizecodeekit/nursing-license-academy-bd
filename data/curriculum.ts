export const curriculumSource = "https://bnmc.gov.bd/sites/default/files/files/bnmc.portal.gov.bd/notices/7884bf24_b8c1_4618_9f9c_c33d04c3dd6b/2023-08-08-14-33-90a0cf4bcb42bb25c8b0ec8975258867.pdf";
export type Subject = {id:string;title:string;bn:string;lessons:number;questions:number;phase:number;supplementary?:boolean};
const rows: [string,string,string,number,number,number,boolean?][] = [
 ["anatomy","Anatomy","অ্যানাটমি",12,150,1],["physiology","Physiology","ফিজিওলজি",12,150,1],["microbiology","Microbiology and Parasitology","মাইক্রোবায়োলজি ও প্যারাসাইটোলজি",8,120,1],["nutrition","Nutrition and Dietetics","পুষ্টি ও খাদ্যবিজ্ঞান",6,100,1],["behavioural-science","Behavioural Science","আচরণবিজ্ঞান",5,80,1],
 ["fundamentals-1","Fundamentals of Nursing I","নার্সিংয়ের মৌলিক বিষয় ১",12,180,2],["fundamentals-2","Fundamentals of Nursing II","নার্সিংয়ের মৌলিক বিষয় ২",12,180,2],["infection-control","Infection Prevention and Control","সংক্রমণ প্রতিরোধ ও নিয়ন্ত্রণ",8,100,2,true],["ethics","Forensic Nursing, Laws and Ethics","ফরেনসিক নার্সিং, আইন ও নীতিশাস্ত্র",5,40,2],
 ["medical-surgical-1","Medical-Surgical Nursing I","মেডিকেল সার্জিক্যাল নার্সিং ১",20,300,3],["medical-surgical-2","Medical-Surgical Nursing II","মেডিকেল সার্জিক্যাল নার্সিং ২",20,300,3],["pharmacology","Pharmacology","ফার্মাকোলজি",14,200,3],["orthopedic","Traumatology and Orthopedic Nursing","অর্থোপেডিক নার্সিং",8,120,3],["gerontology","Gerontological Nursing","বয়স্কদের নার্সিং",6,100,3],["emergency","Emergency and Critical Care Nursing","জরুরি ও ক্রিটিক্যাল কেয়ার নার্সিং",12,180,3],
 ["pediatric","Pediatric Nursing","শিশু নার্সিং",14,200,4],["psychiatric","Psychiatric and Mental Health Nursing","মানসিক স্বাস্থ্য নার্সিং",10,150,4],["midwifery","Midwifery","মিডওয়াইফারি",12,200,4],["obstetrics","Obstetrical and Gynaecological Nursing","প্রসূতি ও স্ত্রীরোগ নার্সিং",14,250,4],["community","Community Health Nursing and Epidemiology","কমিউনিটি স্বাস্থ্য ও এপিডেমিওলজি",12,200,4],
 ["management","Nursing Management","নার্সিং ব্যবস্থাপনা",6,80,5],["education","Nursing Education","নার্সিং শিক্ষা",5,60,5],["research","Nursing Research","নার্সিং গবেষণা",6,80,5],["biostatistics","Biostatistics","জীবপরিসংখ্যান",5,60,5],["informatics","Nursing Informatics","নার্সিং ইনফরমেটিক্স",4,60,5],["english","English and Professional Communication","ইংরেজি ও পেশাগত যোগাযোগ",4,60,5],
 ["clinical-scenarios","Clinical Scenario Practice","ক্লিনিক্যাল অনুশীলন",5,300,6,true],["revision","High-Yield Revision","দ্রুত রিভিশন",8,0,6,true]
];
export const subjects: Subject[]=rows.map(([id,title,bn,lessons,questions,phase,supplementary])=>({id,title,bn,lessons,questions,phase,supplementary}));
export const phases = [
 {id:1,title:"Basic medical sciences",bn:"মৌলিক চিকিৎসাবিজ্ঞান",description:"Build a foundation in the human body, nutrition and microbiology."},
 {id:2,title:"Nursing foundations",bn:"নার্সিংয়ের ভিত্তি",description:"Understand core nursing concepts, safety and professional ethics."},
 {id:3,title:"Clinical nursing",bn:"ক্লিনিক্যাল নার্সিং",description:"Study medical-surgical, pharmacology and specialty care concepts."},
 {id:4,title:"Specialized nursing",bn:"বিশেষায়িত নার্সিং",description:"Prepare across maternal, pediatric, mental and community health."},
 {id:5,title:"Professional nursing",bn:"পেশাগত নার্সিং",description:"Develop research, leadership, communication and education skills."},
 {id:6,title:"Licensing preparation",bn:"লাইসেন্সিং প্রস্তুতি",description:"Combine revision and clinical reasoning with original practice."}
];
export const target = {lessons:subjects.reduce((n,s)=>n+s.lessons,0),questions:subjects.reduce((n,s)=>n+s.questions,0),illustrations:300,flashcards:1000,mocks:20};
export const subjectOf=(id:string)=>subjects.find(s=>s.id===id);
