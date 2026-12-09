async page => {
 const base='http://localhost:3000';
 const errors=[]; page.on('pageerror', e=>errors.push(e.message));
 await page.goto(base); await page.waitForFunction(()=>document.documentElement.dataset.atelierReady==='true');
 await page.evaluate(()=>document.fonts.ready);
 const widths=[320,375,390,430,768,1024,1280,1366,1440,1920,2560];
 const responsive=[];
 for(const width of widths){
   await page.setViewportSize({width,height:900});
   await page.evaluate(()=>new Promise(requestAnimationFrame));
   responsive.push(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth,heroHeadline:!!document.querySelector('h1')})));
 }
 await page.setViewportSize({width:390,height:844});
 await page.getByRole('button',{name:'Open navigation',exact:true}).click();
 const mobileMenu=await page.getByRole('navigation',{name:'Main navigation'}).isVisible();
 await page.screenshot({path:'output/playwright/mobile-menu.png'});
 await page.keyboard.press('Escape');
 const menuEscape=await page.getByRole('button',{name:'Open navigation',exact:true}).getAttribute('aria-expanded')==='false';
 await page.getByRole('button',{name:'Meet OREO, your portfolio guide',exact:true}).click();
 await page.getByRole('button',{name:'Show me the projects',exact:true}).click();
 const guideProjects=await page.locator('.guide-answer').innerText();
 await page.getByRole('textbox',{name:'Ask about Chandan’s portfolio'}).fill('What is HarvestIQ?');
 await page.getByRole('dialog').getByRole('button',{name:'Ask OREO',exact:true}).click();
 const guideHarvest=await page.locator('.guide-answer').innerText();
 await page.screenshot({path:'output/playwright/oreo-guide-mobile.png'});
 await page.keyboard.press('Escape');
 const dialogClosed=!(await page.locator('dialog').evaluate(d=>d.open));
 await page.getByRole('button',{name:'View All Work',exact:true}).click();
 const earlier=await page.locator('#earlier-work').isVisible();
 await page.getByRole('button',{name:'Selected Work',exact:true}).click();
 await page.getByRole('button',{name:'Leave a message',exact:true}).click();
 await page.getByLabel('Your name',{exact:true}).fill('QA test');
 await page.getByLabel('Email address',{exact:true}).fill('test@example.com');
 await page.getByLabel('What’s on your mind?',{exact:true}).fill('This local test must never send an email.');
 await page.route('**/*', route=>route.request().method()==='POST'?route.abort():route.continue());
 await page.getByRole('button',{name:'Send your message',exact:true}).click();
 await page.getByRole('alert').waitFor();
 const formFailure=await page.getByRole('alert').innerText();
 await page.unroute('**/*');
 await page.getByRole('button',{name:'Close message form',exact:true}).click();
 const routes=[];
 for(const path of ['/work/tradevault','/work/doseloop','/work/harvestiq','/work/expense-tracker','/work/one-stop','/research/forecasting','/research/dose-states','/research/system-thinking','/research/ai-workflows']){
   const response=await page.goto(base+path);await page.locator('h1').waitFor();
   routes.push({path,status:response.status(),heading:await page.locator('h1').innerText(),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});
 }
 const missing=await page.goto(base+'/work/not-a-project');const notFound={status:missing.status(),text:await page.locator('h1').innerText()};
 const files=[];for(const path of ['/Chandan_Mahapatra_Resume.pdf','/Chandan_Mahapatra_Research_Paper.pdf','/sitemap.xml','/robots.txt']){const r=await page.request.get(base+path);files.push({path,status:r.status()});}
 await page.goto(base);await page.waitForFunction(()=>document.documentElement.dataset.atelierReady==='true');
 await page.emulateMedia({reducedMotion:'reduce'});
 const reduced=await page.locator('.oreo-eyes').first().evaluate(el=>getComputedStyle(el).animationName);
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>{i.loading='eager';return i.decode().catch(()=>{});}));});
 await page.screenshot({path:'output/playwright/pass-02-mobile.png',fullPage:true});
 await page.setViewportSize({width:1440,height:1000});
 await page.evaluate(async()=>{await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));});
 await page.screenshot({path:'output/playwright/pass-02-desktop.png',fullPage:true});
 const broken=await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.naturalWidth).map(i=>i.src));
 await page.emulateMedia({reducedMotion:'no-preference'});
 return {responsive,mobileMenu,menuEscape,guideProjects,guideHarvest,dialogClosed,earlier,formFailure,routes,notFound,files,reduced,broken,errors};
}

