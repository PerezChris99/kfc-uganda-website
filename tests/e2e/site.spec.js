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
 '/legal-notice'
];

test('home page puts food discovery and ordering first',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Original Recipe\.\s*Uganda’s table\./i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/What are you craving/i})).toBeVisible();
 for(const product of ['Colonel Burger','Chicken Lunch Box','12 Piece Chicken Bucket']){
  const card=page.locator('.offer-tile').filter({has:page.getByRole('heading',{name:product})});
  await expect(card).toHaveCount(1);
  await expect(card.getByRole('link',{name:/Explore this meal/i})).toBeVisible();
 }
 const burgerCard=page.locator('.offer-tile').filter({has:page.getByRole('heading',{name:'Colonel Burger'})});
 await burgerCard.getByRole('link',{name:/Explore this meal/i}).click();
 await expect(page.getByRole('heading',{name:'Make it your meal.'})).toBeVisible();
 await expect(page.getByRole('link',{name:/Find your KFC/i})).toBeVisible();
});

test('menu is searchable and renders product actions',async({page})=>{
 await page.goto('/menu');
 await expect(page.getByRole('heading',{name:/Choose your KFC/i})).toBeVisible();
 await page.getByLabel('Search the menu').fill('Colonel Burger');
 await expect(page.getByRole('heading',{name:'Colonel Burger'})).toBeVisible();
 await expect(page.getByRole('link',{name:/View meal/i})).toBeVisible();
 await page.getByRole('link',{name:/View meal/i}).click();
 await expect(page.getByRole('heading',{name:'Colonel Burger'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Make it your meal.'})).toBeVisible();
 await expect(page.getByLabel(/Portion/i)).toHaveCount(0);
 await expect(page.getByLabel(/Add a side/i)).toHaveCount(0);
 await expect(page.getByRole('button',{name:/Choose a branch first/i})).toBeVisible();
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

test('locator distinguishes mapped pins from unpinned directory records',async({page})=>{
 await page.goto('/locations');
 await expect(page.getByRole('heading',{name:/Find your nearest KFC/i})).toBeVisible();
 await expect(page.getByRole('application',{name:/22 mapped KFC Uganda locations/i})).toBeVisible();
 await expect(page.getByText(/28 publicly identified branch records/i)).toBeVisible();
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
  await expect(page.getByRole('link',{name:new RegExp(title,'i')})).toBeVisible();
 }
});


test('Our Story uses sourced history and distinguishes Uganda milestones',async({page})=>{
 await page.goto('/story');
 await expect(page.getByRole('heading',{name:/A cook in Indiana/i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/11 herbs/i})).toBeVisible();
 await expect(page.getByText(/first official Kentucky Fried Chicken franchise opened in 1952/i)).toBeVisible();
 await expect(page.getByText(/10 December 2013.*Bugolobi, Kampala/i)).toBeVisible();
 await expect(page.getByRole('link',{name:/Find your nearest KFC/i})).toBeVisible();
});

test('Rewards page explains its concept status without fabricating a balance',async({page})=>{
 await page.goto('/account');
 await expect(page.getByRole('heading',{name:/Your rewards, not your points/i})).toBeVisible();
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

for(const viewport of [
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
