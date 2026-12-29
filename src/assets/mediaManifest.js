const heroAsset='https://cdn.sanity.io/images/kbqq3e0r/production/fa82876873634b99e8e2818e316429203ea35afa-8192x5464.jpg';
const heroSauce='https://cdn.sanity.io/images/kbqq3e0r/production/c66bfc97bec9a09704d7892c64c0ef680512674f-7130x7130.jpg';
const heroChicken='https://cdn.sanity.io/images/kbqq3e0r/production/530dfbab5f4bf7b33d736054088ff597f66794aa-3959x3959.jpg';
const heroCar='https://cdn.sanity.io/images/kbqq3e0r/production/ce2d837384cb0d88b5d5bdbb5512081f53b9d62c-8192x4608.jpg';
const offerBurger='https://cdn.sanity.io/images/kbqq3e0r/production/1ff39063ca3bd1e3cf72f0aba8c5c3848b9bd7c3-7579x7579.jpg';
const offerBucket='https://cdn.sanity.io/images/kbqq3e0r/production/4c3e6cc79f56d8e8b5754d073a90c94f63ae7766-5775x5775.jpg';
const offerZinger='https://cdn.sanity.io/images/kbqq3e0r/production/20e60722e05ac58dd420be9c8229cf306a54adf8-10594x6962.jpg';
const srcSet=(a,f)=>[640,960,1440,1920].map(w=>`${a}?fm=${f}&w=${w}&q=76 ${w}w`).join(', ');
export const kfcMedia={
 hero:heroAsset+'?fm=jpg&w=1920&q=76',heroAvifSrcSet:srcSet(heroAsset,'avif'),heroWebpSrcSet:srcSet(heroAsset,'webp'),
 heroSlides:[
 {src:heroAsset+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(heroAsset,'avif'),webpSrcSet:srcSet(heroAsset,'webp'),alt:'KFC Original Recipe chicken in a close-up dining moment',objectPosition:'center 48%',transformOrigin:'55% 50%'},
 {src:heroSauce+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(heroSauce,'avif'),webpSrcSet:srcSet(heroSauce,'webp'),alt:'KFC crispy chicken dipped in sauce',objectPosition:'center 54%',transformOrigin:'50% 55%'},
 {src:heroChicken+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(heroChicken,'avif'),webpSrcSet:srcSet(heroChicken,'webp'),alt:'Close-up of freshly pulled crispy KFC chicken',objectPosition:'center 50%',transformOrigin:'45% 50%'},
 {src:heroCar+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(heroCar,'avif'),webpSrcSet:srcSet(heroCar,'webp'),alt:'Friends sharing KFC chicken during a night drive',objectPosition:'center 52%',transformOrigin:'50% 50%'},
 {src:offerBurger+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(offerBurger,'avif'),webpSrcSet:srcSet(offerBurger,'webp'),alt:'KFC chicken burger with crisp golden coating',objectPosition:'center 50%',transformOrigin:'50% 50%'},
 {src:offerBucket+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(offerBucket,'avif'),webpSrcSet:srcSet(offerBucket,'webp'),alt:'KFC bucket meal ready to share',objectPosition:'center 50%',transformOrigin:'50% 50%'},
 {src:offerZinger+'?fm=jpg&w=1920&q=76',avifSrcSet:srcSet(offerZinger,'avif'),webpSrcSet:srcSet(offerZinger,'webp'),alt:'KFC Zinger-style chicken burger',objectPosition:'center 50%',transformOrigin:'50% 50%'}
 ],
 offerBurger:offerBurger+'?fm=jpg&fit=crop&w=1200&q=78',offerBucket:offerBucket+'?fm=jpg&fit=crop&w=1200&q=78',offerZinger:offerZinger+'?fm=jpg&fit=crop&w=1200&q=78',
 offerBurgerAvifSrcSet:srcSet(offerBurger,'avif'),offerBurgerWebpSrcSet:srcSet(offerBurger,'webp'),offerBucketAvifSrcSet:srcSet(offerBucket,'avif'),offerBucketWebpSrcSet:srcSet(offerBucket,'webp'),offerZingerAvifSrcSet:srcSet(offerZinger,'avif'),offerZingerWebpSrcSet:srcSet(offerZinger,'webp'),
 colonelArchival:'https://cdn.sanity.io/images/kbqq3e0r/production/3571ee13f4df9ff5c50bbb8a00cc174a40f20a4b-938x694.jpg?q=84&w=1400',
 sandersRestaurant:'https://cdn.sanity.io/images/kbqq3e0r/production/288825725f543825748b1ac937d31420e2337017-938x694.jpg?q=84&w=1400',
 legacyLogo:'https://www.yum.com/wps/wcm/connect/yumbrands/a50575a4-e359-4615-8b26-439860367e6c/KFC%2B1978%2Blogo_720x400.png?CACHEID=ROOTWORKSPACE.Z18_4OK424423PQ520667RKLCR3157-a50575a4-e359-4615-8b26-439860367e6c-pXMEki6&MOD=AJPERES',
 ugandaBugolobi:'https://pub-5bcc3edf34304d04b59dc91e1ad9d2fd.r2.dev/uganda.tortoisepath.com/uploads/2024/04/13041935/KFC-Bugolobi-Kampala-Uganda-TortoisePathcom-jpeg.webp',
 ugandaInterior:'https://pub-5bcc3edf34304d04b59dc91e1ad9d2fd.r2.dev/uganda.tortoisepath.com/uploads/2024/04/13042058/KFC-Kampala-Boulevard-Kampala-Uganda-TortoisePathcom-2-jpeg.webp',
 lunchbox:'https://cdn.tictuk.com/bab44093-cdab-c7f4-1d25-2c508f70446b/de1c1a64-1e92-0bf5-0d0e-5e8995b421f9.jpeg?a=29b1e9b3-6315-d6c1-59b4-b08b217b2f44',
 burger:'https://cdn.tictuk.com/96309cfa-802c-f2cd-e79e-71062fea6db5/bd147f81-fe84-1636-5768-d34e5e0e9022.jpeg?a=b8bf1fdb-cf79-253b-7999-d89ca9663d7c',
 bucket:'https://cdn.tictuk.com/96309cfa-802c-f2cd-e79e-71062fea6db5/8fc25d35-9ee6-1837-3bba-5ef6c0e41047.png?a=c5c0be9b-8c94-6b29-776c-ac30a7b5a75e',
 redBurgerCombo:'https://cdn.tictuk.com/96309cfa-802c-f2cd-e79e-71062fea6db5/f08b92a3-b74d-cbec-5c78-3a0067cff054.png?a=7dc54bac-f493-35af-1131-10ca468cd565',
 loadedBurger:'https://cdn.tictuk.com/96309cfa-802c-f2cd-e79e-71062fea6db5/19f734d2-e113-bda6-a569-d182278113a6.png?a=c9175471-a5c1-def3-7935-dfaae3db94e2'
};
export const mediaRightsNote='KFC Global image-library photography is licensed only for approved KFC brand use; KFC Uganda/Tictuk and TortoisePath media may require permission before public commercial use.';