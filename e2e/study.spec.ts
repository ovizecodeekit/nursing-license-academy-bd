import {test,expect} from "@playwright/test";
import {lessons} from "../data/content";

test("public curriculum, bilingual lesson and saved progress",async({page})=>{
 await page.goto("/");
 await expect(page.getByRole("heading",{name:"Prepare with confidence."})).toBeVisible();
 await page.getByRole("link",{name:"Explore curriculum"}).click();
 await page.getByRole("link",{name:/Fundamentals of Nursing I নার্সিংয়ের মৌলিক বিষয় ১/}).click();
 await page.getByRole("link",{name:/The nursing process/}).click();
 await expect(page.getByRole("heading",{name:"The nursing process (ADPIE)"})).toBeVisible();
 await page.getByRole("button",{name:"Mark complete"}).click();
 await page.getByRole("button",{name:"Bookmark",exact:true}).click();
 await page.reload();
 await expect(page.getByRole("button",{name:"Completed",exact:true})).toBeVisible();
 await expect(page.getByRole("button",{name:"Bookmarked",exact:true})).toBeVisible();
 await page.goto("/bookmarks/");
 await expect(page.getByRole("heading",{name:"The nursing process (ADPIE)"})).toBeVisible();
 await page.goto("/dashboard/");
 await expect(page.getByText("1/"+lessons.length,{exact:true})).toBeVisible();
});

test("practice persists options and history",async({page})=>{
 await page.goto("/practice/?lesson=nursing-process");
 await page.getByLabel("Lesson", {exact:true}).selectOption("nursing-process");
 await page.getByLabel("Number of questions").fill("1");
 await page.getByRole("button",{name:"Start practice"}).click();
 const prompt=await page.locator(".question-panel h2").innerText();
 await page.getByRole("radio").first().click();
 await page.reload();
 await expect(page.locator(".question-panel h2")).toHaveText(prompt);
 await expect(page.getByRole("radio").first()).toHaveAttribute("aria-checked","true");
 await page.getByRole("button",{name:"Check answer"}).click();
 await expect(page.locator(".feedback")).toBeVisible();
 await page.getByRole("button",{name:"Finish",exact:true}).click();
 await page.getByRole("button",{name:"Submit",exact:true}).click();
 await expect(page.getByRole("heading",{name:"Session results"})).toBeVisible();
 await page.goto("/history/");
 await expect(page.locator(".history-list details")).toHaveCount(1);
});

test("mock survives reload and expiration submits once",async({page})=>{
 await page.goto("/mock-exams/");
 await page.getByLabel("Number of questions").fill("2");
 await page.getByLabel("Duration (minutes)").fill("2");
 await page.getByRole("button",{name:"Start timed exam"}).click();
 await expect(page.locator(".timer")).toBeVisible();
 await page.getByRole("radio").first().click();
 await expect(page.locator(".feedback")).toHaveCount(0);
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("nursing-academy:v1")!).session);
 await page.reload();
 await expect(page.getByRole("radio").first()).toHaveAttribute("aria-checked","true");
 await page.evaluate((id)=>{const key="nursing-academy:v1";const p=JSON.parse(localStorage.getItem(key)!);if(p.session.id===id){p.session.startedAt=Date.now()-121000;p.session.expiresAt=Date.now()-1000;localStorage.setItem(key,JSON.stringify(p))}},saved.id);
 await page.reload();
 await expect(page.getByRole("heading",{name:"Session results"})).toBeVisible();
 await page.goto("/history/");
 await expect(page.locator(".history-list details")).toHaveCount(1);
});

test("planner and theme persist, mobile nav fits",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 await expect(page.getByRole("button",{name:"Toggle navigation"})).toBeVisible();
 await page.getByRole("button",{name:"Toggle navigation"}).click();
 await page.getByRole("link",{name:"Study plan",exact:true}).click();
 await page.getByLabel("Days remaining").fill("3");
 await page.getByRole("button",{name:"Generate plan"}).click();
 await expect(page.getByRole("heading",{name:"Your 3-day plan"})).toBeVisible();
 await page.locator(".day input").first().check();
 await page.reload();
 await expect(page.getByText("1/3 days completed")).toBeVisible();
 await page.getByRole("button",{name:"Toggle dark mode"}).click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 await page.reload();
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
});

test("local backup restores progress and rejects malformed data without changing it",async({page})=>{
 await page.goto("/learn/fundamentals-1/nursing-process/");
 await page.getByRole("button",{name:"Mark complete"}).click();
 const backup=await page.evaluate(()=>localStorage.getItem("nursing-academy:v1")!);
 await page.goto("/settings/");
 await page.getByRole("button",{name:"Reset local progress"}).click();
 await page.getByRole("button",{name:"Reset everything"}).click();
 await page.getByLabel("Restore local progress").setInputFiles({name:"progress.json",mimeType:"application/json",buffer:Buffer.from(backup)});
 await page.getByRole("button",{name:"Restore backup"}).click();
 await expect(page.getByRole("status")).toHaveText("Backup restored successfully.");
 await page.getByLabel("Restore local progress").setInputFiles({name:"bad.json",mimeType:"application/json",buffer:Buffer.from('{"version":1}')});
 await page.getByRole("button",{name:"Restore backup"}).click();
 await expect(page.getByRole("status")).toContainText("Invalid or incompatible backup.");
 await page.goto("/learn/fundamentals-1/nursing-process/");
 await expect(page.getByRole("button",{name:"Completed",exact:true})).toBeVisible();
});

test("fixed draft form starts 100 questions and persists after refresh",async({page})=>{
 await page.goto("/mock-exams/");
 await page.getByRole("button",{name:"Mixed practice form 01 · 100 questions"}).click();
 await expect(page.getByText("1 of 100",{exact:true})).toBeVisible();
 await expect(page.locator(".timer")).toBeVisible();
 const ids=await page.evaluate(()=>JSON.parse(localStorage.getItem("nursing-academy:v1")!).session.questionIds as string[]);
 expect(new Set(ids).size).toBe(100);
 const prompt=await page.locator(".question-panel h2").innerText();
 await page.reload();
 await expect(page.locator(".question-panel h2")).toHaveText(prompt);
});
