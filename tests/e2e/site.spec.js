import {test,expect} from '@playwright/test';

const publicRoutes=[
 '/',
 '/menu',
 '/menu/colonel-burger',
 '/offers',
 '/locations',
 '/story',
 '/checkout',
 '/account',
 '/legal',
 '/privacy',
 '/terms',
 '/cookies',
 '/delivery',
 '/refunds',
 '/allergens',
 '/accessibility',
 '/legal-notice',
 '/lg',
 '/lg/menu',
 '/lg/menu/colonel-burger',
 '/lg/offers',
 '/lg/locations',
 '/lg/story',
 '/lg/checkout',
 '/lg/account',
 '/lg/legal',
 '/lg/privacy',
 '/lg/terms',
 '/lg/cookies',
 '/lg/delivery',
 '/lg/refunds',
 '/lg/allergens',
 '/lg/accessibility',
 '/lg/legal-notice'
];

test('home page presents a premium menu-led experience below the hero',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Original Recipe\.\s*Uganda’s table\./i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/Good things are worth gathering for/i})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Track your order in the KFC Uganda app.'})).toHaveCount(1);
 await expect(page.locator('.home-story-section .story-band')).toHaveCount(1);
 await expect(page.getByRole('heading',{name:/11 herbs and spices/i})).toBeVisible();
 const features=page.locator('.home-feature-card');
 await expect(features).toHaveCount(3);
 for(const product of ['Kentucky Bucket','Colonel Burger','Zinger Burger']) await expect(features.filter({hasText:product})).toHaveCount(1);
 const bucket=features.filter({hasText:'Kentucky Bucket'});
 await expect(bucket.locator('img')).toHaveAttribute('src',/cdn\.sanity\.io/);
 await bucket.click();
 await expect(page.getByRole('heading',{name:'Kentucky Bucket'})).toBeVisible();
 await expect(page.getByRole('button',{name:/Choose a branch first/i})).toBeVisible();
});

test('Follow your appetite shows every category without horizontal scrolling',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 const rail=page.getByRole('navigation',{name:'Menu categories'});
 await expect(rail).toBeVisible();
 await expect(rail.getByRole('link')).toHaveCount(15);
 const layout=await rail.evaluate(node=>({
  overflowX:getComputedStyle(node).overflowX,
  scrollWidth:node.scrollWidth,
  clientWidth:node.clientWidth,
  display:getComputedStyle(node).display,
  links:Array.from(node.querySelectorAll('a')).map(link=>({
   visible:link.getBoundingClientRect().width>0,
   right:link.getBoundingClientRect().right
  }))
 }));
 expect(layout.display).toBe('grid');
 expect(layout.overflowX).toBe('visible');
 expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);
 expect(layout.links.every(link=>link.visible&&link.right<=390)).toBe(true);
});

test('menu is searchable and renders product actions',async({page})=>{
 await page.goto('/menu');
 await expect(page.getByRole('heading',{name:/Explore the menu/i})).toBeVisible();
 await page.getByLabel('Search the menu').fill('Kyamusa Bucket');
 await expect(page.locator('.menu-card h3 a',{hasText:'Kyamusa Bucket'})).toBeVisible();
 const kyamusaCard=page.locator('.menu-card').filter({has:page.getByRole('heading',{name:'Kyamusa Bucket'})});
 await expect(kyamusaCard).toHaveCount(1);
 const viewItem=kyamusaCard.getByRole('link',{name:/View item/i});
 await expect(viewItem).toBeVisible();
 await viewItem.click();
 await expect(page.locator('main h1')).toHaveText('Kyamusa Bucket');
 await expect(page.getByRole('button',{name:/Choose a branch first/i})).toBeVisible();
 await expect(page.getByText(/Nutrition and allergens/i)).toBeVisible();
});

test.describe('mobile-first navigation',()=>{
 test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 test('bottom dock and More sheet provide secondary destinations',async({page})=>{
  await page.goto('/');
  const dock=page.getByRole('navigation',{name:'Primary mobile navigation'});
  await expect(dock).toBeVisible();
  for(const label of ['Home','Menu','Offers','Find us']) await expect(dock.getByRole('link',{name:label})).toBeVisible();
  await dock.getByRole('button',{name:'More'}).click();
  await expect(page.getByRole('dialog',{name:/More to discover/i})).toBeVisible();
  await page.getByRole('link',{name:/Legal & policies/i}).click();
  await expect(page.getByRole('heading',{name:/Legal & policies/i})).toBeVisible();
 });
});

test('locations overview is concise and leaves the main workspace to map and directory',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/locations');
 const heading=page.getByRole('heading',{name:'Find a KFC in Uganda.'});
 await expect(heading).toBeVisible();
 await expect(page.locator('.locator-overview-copy > p:last-child')).toContainText('Search the 28-branch directory');
 await expect(page.locator('.locator-overview-facts')).toContainText('22 mapped branches');
 await expect(page.locator('.locator-overview')).toBeVisible();
 await expect(page.locator('.locator-hero,.locator-progress,.locator-intro')).toHaveCount(0);
 const copy=await page.evaluate(()=>{
  const left=document.querySelector('.locator-overview-copy > p:last-child').textContent;
  const right=Array.from(document.querySelectorAll('.locator-overview-facts p')).map(node=>node.textContent).join(' ');
  const count=text=>(text.match(/[.!?](?:\s|$)/g)||[]).length;
  const header=document.querySelector('.locator-overview').getBoundingClientRect();
  const workspace=document.querySelector('.locator-workspace').getBoundingClientRect();
  return {leftSentences:count(left),rightSentences:count(right),headerBottom:header.bottom,workspaceTop:workspace.top};
 });
 expect(copy.leftSentences).toBe(2);
 expect(copy.rightSentences).toBe(2);
 expect(copy.workspaceTop-copy.headerBottom).toBeLessThanOrEqual(26);
 await expect(page.locator('.branch-map-shell')).toBeVisible();
 await expect(page.locator('.branch-directory')).toBeVisible();
 await expect(page.locator('.locator-service-card')).toHaveCount(0);
 await expect(page.getByText(/Delivery or pickup/i)).toHaveCount(0);
 await expect(page.locator('#fulfilment-location')).toHaveCount(0);
 await expect(page.getByRole('application',{name:/22 mapped KFC Uganda locations/i})).toBeVisible();
 await expect(page.getByText('Pin pending').first()).toBeVisible();
 await expect(page.getByRole('button',{name:/Use my location/i})).toBeVisible();
});


test('selecting a directory branch without a verified pin explains the routing limit',async({page})=>{
 await page.goto('/locations');
 const mbarara=page.getByRole('article',{name:'KFC Mbarara'});
 await mbarara.getByRole('button',{name:'Choose branch'}).click();
 await expect(page.getByText(/KFC Mbarara is selected.*exact map pin is still being confirmed/i)).toBeVisible();
});

test('legal hub links to the complete customer policy set',async({page})=>{
 await page.goto('/legal');
 await expect(page.getByRole('heading',{name:/Legal & policies/i})).toBeVisible();
 for(const title of ['Privacy notice','Terms & conditions','Cookie policy','Delivery & pickup','Cancellations & refunds','Allergens & nutrition','Accessibility statement','Legal & brand notice']){
  await expect(page.locator('main').getByRole('link',{name:new RegExp(title,'i')})).toBeVisible();
 }
});


test('Our Story uses sourced history and distinguishes Uganda milestones',async({page})=>{
 await page.goto('/story');
 await expect(page.getByRole('heading',{name:/A Kentucky kitchen/i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/Eleven herbs/i}).first()).toBeVisible();
 await expect(page.getByText(/first official Kentucky Fried Chicken franchise opened in 1952/i)).toBeVisible();
 await expect(page.getByText(/10 December 2013.*Bugolobi, Kampala/i)).toBeVisible();
 await expect(page.getByRole('link',{name:/Find your nearest KFC/i})).toBeVisible();
});

test('Rewards page explains its concept status without fabricating a balance',async({page})=>{
 await page.goto('/account');
 await expect(page.getByRole('heading',{name:/Rewards should feel simple/i})).toBeVisible();
 await expect(page.getByText(/Uganda availability is unconfirmed/i)).toBeVisible();
 await expect(page.getByText(/No live/i).first()).toBeVisible();
 await expect(page.getByRole('heading',{name:'Discover'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Participate'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Access'})).toBeVisible();
});

test('unknown routes do not fall through to the privacy notice',async({page})=>{
 await page.goto('/this-is-not-a-page');
 await expect(page.getByRole('heading',{name:/That page isn['’]t on the menu/i})).toBeVisible();
});

test('mobile header brand, Uganda label and controls never overlap',async({page})=>{
 for(const width of [320,360,375,390,430]){
  await page.setViewportSize({width,height:844});
  await page.goto('/menu/');
  const boxes=await page.evaluate(()=>{
   const box=selector=>{const node=document.querySelector(selector),r=node.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width};};
   return {
    brand:box('.site-header .brand'),
    location:box('.site-header .brand-location'),
    actions:box('.site-header .header-actions'),
    language:box('.site-header .language-switcher'),
    theme:box('.site-header .theme-toggle'),
    documentWidth:document.documentElement.scrollWidth,
    viewportWidth:innerWidth
   };
  });
  expect(boxes.brand.width).toBeGreaterThan(0);
  expect(boxes.location.width).toBeGreaterThan(0);
  expect(boxes.brand.right).toBeLessThanOrEqual(boxes.actions.left+1);
  expect(boxes.language.right).toBeLessThanOrEqual(boxes.theme.left+1);
  expect(boxes.actions.right).toBeLessThanOrEqual(width+1);
  expect(boxes.documentWidth).toBeLessThanOrEqual(boxes.viewportWidth);
 }
});

test('mobile navigation uses a fixed bottom dock and content clears it',async({page})=>{
 await page.setViewportSize({width:375,height:812});
 await page.goto('/menu/');
 const dock=page.getByRole('navigation',{name:'Primary mobile navigation'});
 await expect(dock).toBeVisible();
 const dockPosition=await dock.evaluate(node=>getComputedStyle(node).position);
 const toolbarPosition=await page.locator('.menu-toolbar').evaluate(node=>getComputedStyle(node).position);
 expect(dockPosition).toBe('fixed');
 expect(toolbarPosition).toBe('static');
 const firstCard=page.locator('.menu-grid > .menu-card').first();
 await expect(firstCard).toBeVisible();
 await page.evaluate(()=>window.scrollTo(0,500));
 expect(await dock.evaluate(node=>getComputedStyle(node).position)).toBe('fixed');
 const bodyPadding=await page.locator('body').evaluate(node=>parseFloat(getComputedStyle(node).paddingBottom));
 expect(bodyPadding).toBeGreaterThanOrEqual(80);
 await expect(firstCard).toBeVisible();
});

test('non-home page titles stay centred and fit their responsive layouts',async({page})=>{
 for(const width of [320,360,390,768,1440]){
  await page.setViewportSize({width,height:900});
  for(const route of ['/menu/','/offers/','/locations/','/checkout/','/legal/','/account/','/story/']){
   await page.goto(route);
   const heading=route==='/account/'?page.locator('.reward-hero h1'):route==='/story/'?page.locator('.story-opening-copy h1'):route==='/locations/'?page.locator('.locator-overview h1'):page.locator('.page-shell > .section-heading h1');
   await expect(heading).toBeVisible();
   const metrics=await heading.evaluate(node=>({height:node.getBoundingClientRect().height,lineHeight:parseFloat(getComputedStyle(node).lineHeight),whiteSpace:getComputedStyle(node).whiteSpace,textAlign:getComputedStyle(node).textAlign}));
   expect(metrics.textAlign).toBe(route==='/locations/'?'start':'center');
   expect(metrics.height).toBeLessThanOrEqual(metrics.lineHeight*4);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 }
});

test('locations search and map remain responsive across small phones and tablets',async({page})=>{
 for(const width of [320,360,375,390,430,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/locations/');
  await expect(page.locator('.locator-overview')).toBeVisible();
  await expect(page.locator('.branch-map-shell')).toBeVisible();
  const dimensions=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,innerWidth:innerWidth}));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth);
  const search=page.getByRole('searchbox',{name:'Search locations'});
  await expect(search).toBeVisible();
  const searchWidth=await search.evaluate(node=>node.getBoundingClientRect().width);
  expect(searchWidth).toBeGreaterThan(180);
 }
});

test('branch directory and policy section headings are centred',async({page})=>{
 await page.goto('/locations/');
 for(const selector of ['.locator-directory-heading h2']){
  const heading=page.locator(selector);
  await expect(heading).toBeVisible();
  await expect.poll(()=>heading.evaluate(node=>getComputedStyle(node).textAlign)).toBe('center');
 }
 await page.goto('/privacy/');
 const policyHeading=page.locator('.legal-copy > section > h2').first();
 await expect(policyHeading).toBeVisible();
 await expect.poll(()=>policyHeading.evaluate(node=>getComputedStyle(node).textAlign)).toBe('center');
});

test('Rewards introduction is compact and the Corbin origin section follows the opening closely',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/account/');
 const rewards=page.locator('.reward-hero');
 await expect(rewards.getByRole('heading',{name:'Rewards should feel simple.'})).toBeVisible();
 const rewardsMetrics=await rewards.evaluate(node=>({height:node.getBoundingClientRect().height,padding:getComputedStyle(node).paddingTop}));
 expect(rewardsMetrics.height).toBeLessThan(330);
 expect(parseFloat(rewardsMetrics.padding)).toBeLessThanOrEqual(20);
 await page.goto('/story/');
 await expect(page.locator('.story-opening')).toBeVisible();
 await expect(page.locator('.spice-scene')).toBeVisible();
 const gap=await page.evaluate(()=>{
  const opening=document.querySelector('.story-opening').getBoundingClientRect();
  const origin=document.querySelector('.spice-scene').getBoundingClientRect();
  return origin.top-opening.bottom;
 });
 expect(gap).toBeLessThanOrEqual(48);
});

for(const viewport of [
 {name:'narrow mobile',width:320,height:812,isMobile:true,hasTouch:true},
 {name:'mobile',width:390,height:844,isMobile:true,hasTouch:true},
 {name:'tablet',width:768,height:1024,isMobile:false,hasTouch:true},
 {name:'desktop',width:1440,height:900,isMobile:false,hasTouch:false}
]){
 test(`all primary routes reflow without horizontal overflow on ${viewport.name}`,async({browser})=>{
  const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.isMobile,hasTouch:viewport.hasTouch});
  const page=await context.newPage();
  for(const route of publicRoutes){
   await page.goto(route);
   await expect(page.locator('main h1').first()).toBeVisible();
   const width=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,innerWidth:window.innerWidth}));
   if(width.scrollWidth>width.innerWidth){
    const offenders=await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).map(element=>{
     const rect=element.getBoundingClientRect(),style=getComputedStyle(element);
     return {tag:element.tagName,cls:typeof element.className==='string'?element.className:'',id:element.id,left:Math.round(rect.left),right:Math.round(rect.right),width:Math.round(rect.width),scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,overflowX:style.overflowX,minWidth:style.minWidth,position:style.position,whiteSpace:style.whiteSpace};
    }).filter(item=>item.right>innerWidth+1||item.left< -1&&item.width>innerWidth).sort((a,b)=>b.right-a.right).slice(0,35));
    console.log('ROUTE OVERFLOW',route,viewport.width,JSON.stringify(offenders));
   }
   expect(width.scrollWidth, `${route} overflows at ${viewport.width}px`).toBeLessThanOrEqual(width.innerWidth);
  }
  await context.close();
 });
}

test('locations map and branch directory sit side by side on desktop and stack on mobile',async({page})=>{
 for(const width of [1440,1024,820,390]){
  await page.setViewportSize({width,height:900});
  await page.goto('/locations/');
  await expect(page.locator('.locator-workspace')).toBeVisible();
  const geometry=await page.evaluate(()=>{
   const map=document.querySelector('.locator-map-column').getBoundingClientRect();
   const directory=document.querySelector('.locator-directory').getBoundingClientRect();
   return {map:{left:map.left,right:map.right,top:map.top,bottom:map.bottom},directory:{left:directory.left,right:directory.right,top:directory.top,bottom:directory.bottom},width:innerWidth,scrollWidth:document.documentElement.scrollWidth};
  });
  expect(geometry.scrollWidth).toBeLessThanOrEqual(width);
  if(width>980){
   expect(geometry.map.right).toBeLessThanOrEqual(geometry.directory.left+2);
   expect(Math.abs(geometry.map.top-geometry.directory.top)).toBeLessThanOrEqual(2);
   expect(Math.abs(geometry.map.bottom-geometry.directory.bottom)).toBeLessThanOrEqual(2);
  }else{
   expect(geometry.directory.top).toBeGreaterThan(geometry.map.bottom-80);
  }
 }
});

test('mobile locations keeps map above branches and selecting a branch highlights its pin',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/locations/');
 const workspace=page.locator('.locator-workspace');
 await expect(workspace).toBeVisible();
 const map=workspace.locator('.locator-map-column');
 const directory=workspace.locator('.locator-directory');
 await expect(map).toBeVisible();
 await expect(directory).toBeVisible();
 const positions=await page.evaluate(()=>{
  const map=document.querySelector('.locator-map-column').getBoundingClientRect();
  const list=document.querySelector('.locator-directory').getBoundingClientRect();
  return {mapBottom:map.bottom,listTop:list.top};
 });
 expect(positions.listTop).toBeGreaterThan(positions.mapBottom-20);
 const branch=page.getByRole('article',{name:'KFC Kitetika'});
 await branch.getByRole('button',{name:'Choose branch'}).click();
 await expect(branch).toHaveAttribute('data-selected','true');
 await expect(page.locator('.kfc-map-pin.is-selected')).toBeVisible();
});

test('selecting a branch updates its pin without scrolling the page',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/locations/');
 const branch=page.getByRole('article',{name:'KFC Kitetika'});
 const choose=branch.getByRole('button',{name:'Choose branch'});
 await choose.scrollIntoViewIfNeeded();
 const before=await page.evaluate(()=>window.scrollY);
 await choose.click();
 await expect(branch).toHaveAttribute('data-selected','true');
 await expect(page.locator('.kfc-map-pin.is-selected')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(before);
});


test('selected branch details render below a full-size map without compressing it',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/locations/');
 const map=page.locator('.branch-map-frame');
 await expect(map).toBeVisible();
 const originalHeight=await map.evaluate(node=>node.getBoundingClientRect().height);
 expect(originalHeight).toBeGreaterThanOrEqual(560);

 const branch=page.getByRole('article',{name:'KFC Kitetika'});
 await branch.getByRole('button',{name:'Choose branch'}).click();
 const details=page.locator('.nearest-branch-card');
 await expect(details).toBeVisible();
 const geometry=await page.evaluate(()=>{
  const frame=document.querySelector('.branch-map-frame').getBoundingClientRect();
  const selected=document.querySelector('.nearest-branch-card').getBoundingClientRect();
  return {mapHeight:frame.height,mapBottom:frame.bottom,detailsTop:selected.top};
 });
 expect(geometry.mapHeight).toBe(originalHeight);
 expect(geometry.detailsTop).toBeGreaterThanOrEqual(geometry.mapBottom);
 await expect(branch).toHaveAttribute('data-selected','true');
});

test('shared content surfaces use restrained square corners and no decorative elevation',async({page})=>{
 await page.goto('/menu/');
 await expect(page.locator('.menu-card').first()).toBeVisible();
 await expect(page.locator('.menu-card-cta').first()).toBeVisible();
 await expect(page.locator('.menu-search-control')).toBeVisible();
 const metrics=await page.evaluate(()=>{
  const selectors=['.menu-card','.menu-card-cta','.menu-search-control'];
  return selectors.map(selector=>{
   const node=document.querySelector(selector);
   const style=getComputedStyle(node);
   return {selector,radius:parseFloat(style.borderTopLeftRadius),shadow:style.boxShadow};
  });
 });
 for(const item of metrics){
  expect(item.radius, item.selector).toBeLessThanOrEqual(2);
  expect(item.shadow, item.selector).toBe('none');
 }
});

test('map pin popup selection does not auto-pan the map or scroll the document',async({page})=>{
 await page.setViewportSize({width:1440,height:1400});
 await page.goto('/locations/');
 const marker=page.locator('.leaflet-marker-icon[title="KFC Kitetika"]');
 await expect(marker).toBeVisible();
 const before=await page.evaluate(()=>window.scrollY);
 await marker.evaluate(node=>node.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window})));
 await expect(page.locator('.kfc-map-popup')).toBeVisible();
 await expect(page.locator('.kfc-map-pin.is-selected')).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(before);
});


test('homepage has one story feature and exactly one order-tracking handoff',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.home-story-section')).toHaveCount(1);
 await expect(page.getByRole('heading',{name:'11 herbs and spices. Still kept secret in Kentucky.'})).toBeVisible();
 await expect(page.locator('.home-app-section')).toHaveCount(1);
 await expect(page.getByRole('heading',{name:'Track your order in the KFC Uganda app.'})).toHaveCount(1);
});

test('locations footer keeps its logo, navigation and legal copy aligned',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/locations/');
 const footer=page.locator('.site-footer');
 await expect(footer).toBeVisible();
 const desktop=await footer.evaluate(node=>{
  const rect=selector=>{const box=node.querySelector(selector).getBoundingClientRect();return {left:box.left,right:box.right};};
  const logo=rect('.footer-brand-lockup .kfc-lockup');
  const label=rect('.footer-brand-location');
  const columns=Array.from(node.querySelectorAll('.footer-grid > *')).map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right};});
  return {logo,label,columns,scrollWidth:node.scrollWidth,clientWidth:node.clientWidth};
 });
 expect(desktop.logo.right).toBeLessThanOrEqual(desktop.label.left+1);
 expect(desktop.columns).toHaveLength(3);
 expect(desktop.columns[0].right).toBeLessThanOrEqual(desktop.columns[1].left+1);
 expect(desktop.columns[1].right).toBeLessThanOrEqual(desktop.columns[2].left+1);
 expect(desktop.scrollWidth).toBeLessThanOrEqual(desktop.clientWidth+1);
 await page.setViewportSize({width:390,height:844});
 await page.reload();
 const mobile=await footer.evaluate(node=>({scrollWidth:node.scrollWidth,clientWidth:node.clientWidth}));
 expect(mobile.scrollWidth).toBeLessThanOrEqual(mobile.clientWidth+1);
 await expect(footer.locator('.footer-brand-lockup')).toBeVisible();
 await expect(footer.getByRole('navigation',{name:'Explore KFC'})).toBeVisible();
 await expect(footer.getByRole('navigation',{name:'Legal and customer policies'})).toBeVisible();
});

test('internal page links reset scroll to the top on desktop and mobile',async({page})=>{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  await page.goto('/story/');
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeGreaterThan(0);
  await page.locator('.site-footer').getByRole('link',{name:'Find a KFC'}).click();
  await expect(page.getByRole('heading',{name:'Find a KFC in Uganda.'})).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(0);
 }
});


test('footer follows the actual theme control: whitesmoke and cream in light mode, black in dark mode',async({page})=>{
 await page.emulateMedia({colorScheme:'light'});
 await page.goto('/locations/');
 const footer=page.locator('.site-footer');
 const readColors=()=>footer.evaluate(node=>{
  const footerStyle=getComputedStyle(node);
  const brandStyle=getComputedStyle(node.querySelector('.footer-brand-column'));
  return {
   background:footerStyle.backgroundColor,
   text:footerStyle.color,
   brandBackground:brandStyle.backgroundColor
  };
 });
 await expect(page.getByRole('button',{name:'Switch to dark theme'})).toBeVisible();
 await expect.poll(async()=>readColors()).toMatchObject({
  background:'rgb(245, 245, 245)',
  brandBackground:'rgb(251, 247, 242)',
  text:'rgb(32, 33, 36)'
 });

 await page.getByRole('button',{name:'Switch to dark theme'}).click();
 await expect(page.getByRole('button',{name:'Switch to light theme'})).toBeVisible();
 await expect.poll(async()=>readColors()).toMatchObject({
  background:'rgb(8, 8, 8)',
  brandBackground:'rgb(17, 17, 17)',
  text:'rgb(250, 250, 250)'
 });

 await page.getByRole('button',{name:'Switch to light theme'}).click();
 await expect(page.getByRole('button',{name:'Switch to dark theme'})).toBeVisible();
 await expect.poll(async()=>readColors()).toMatchObject({
  background:'rgb(245, 245, 245)',
  brandBackground:'rgb(251, 247, 242)',
  text:'rgb(32, 33, 36)'
 });
});


test('top navigation keeps a subtle glass surface in light and dark themes',async({page})=>{
 await page.emulateMedia({colorScheme:'light'});
 await page.goto('/');
 const header=page.locator('.site-header');
 const readSurface=()=>header.evaluate(node=>{
  const style=getComputedStyle(node);
  return {
   background:style.backgroundColor,
   border:style.borderBottomColor,
   backdrop:style.backdropFilter
  };
 });

 await expect(page.getByRole('button',{name:'Switch to dark theme'})).toBeVisible();
 const light=await readSurface();
 expect(light.background).toBe('rgba(250, 250, 250, 0.82)');
 expect(light.border).toBe('rgba(32, 33, 36, 0.11)');
 expect(light.backdrop).toContain('blur(16px)');

 await page.getByRole('button',{name:'Switch to dark theme'}).click();
 await expect(page.getByRole('button',{name:'Switch to light theme'})).toBeVisible();
 await expect.poll(async()=>readSurface()).toMatchObject({
  background:'rgba(8, 8, 8, 0.78)',
  border:'rgba(250, 250, 250, 0.13)'
 });
 const dark=await readSurface();
 expect(dark.backdrop).toContain('blur(16px)');
});
