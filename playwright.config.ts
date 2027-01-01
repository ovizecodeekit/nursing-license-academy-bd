import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./e2e", fullyParallel:true, workers:2,
 use:{baseURL:"http://127.0.0.1:3100",headless:true,launchOptions:process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]}:{}},
 webServer:{command:"python3 -m http.server 3100 --bind 127.0.0.1 --directory out",url:"http://127.0.0.1:3100",reuseExistingServer:false}
});
