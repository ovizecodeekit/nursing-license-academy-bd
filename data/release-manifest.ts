// Never populate this file with invented reviewer details, approvals or official rules.
// A review record is a pointer to an actual signed/authorized review retained by maintainers.
export type ReviewRecord={id:string;kind:"lesson"|"question"|"flashcard"|"illustration"|"mock";reviewer:string;qualification:string;reviewDate:string;sourceEvidence:string;recordReference:string;decision:"approved"};
export type OfficialRuleRecord={key:"curriculum-edition"|"exam-blueprint"|"question-count"|"time-limit"|"scoring"|"pass-threshold"|"negative-marking"|"eligibility"|"past-paper-permission";sourceUrl:string;applicableCohort:string;verifiedDate:string;verifiedBy:string;recordReference:string};
export const reviewRecords:ReviewRecord[]=[];
export const officialRules:OfficialRuleRecord[]=[];
export const reviewedIllustrations:{id:string;lessonId:string;file:string;alt:string;license:string}[]=[];
export const approvedMockForms:{id:string;questionIds:string[];officialRuleRecord:string}[]=[];
