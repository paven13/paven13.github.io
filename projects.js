// Name, repository, type, summary, demo URL, private
const works=[
['CampusShield','campus-shield','Campus safety','A campus emergency response platform built for Kongu Engineering College.'],
['Urge Breaker','Urge-Breaker','Android · Kotlin','An Android app that introduces a short breathing pause before opening habit-forming apps.'],
['Life Quest','Life-Quest','Productivity · Next.js','A personal role-playing dashboard for deadlines, workouts and digital habits.','https://life-quest-dusky-eight.vercel.app'],
['SHYN Signature','for-salon','Salon · HTML','A single-page website for SHYN Signature Salon in Periyar Nagar, Erode.','https://www.shynsignaturesalon.com/'],
['AP Dental Care','ap-dental-clinic','Healthcare · Next.js',PROJECTS[0].overview,'https://ap-dental-clinic.vercel.app'],
['Pawfect','demo-petshop','Retail · React',PROJECTS[1].overview,'https://demo-petshop-tan.vercel.app'],
];
const order=['Urge-Breaker','Life-Quest','campus-shield','ap-dental-clinic','demo-petshop','for-salon'];
works.sort((a,b)=>(order.indexOf(a[1])<0?99:order.indexOf(a[1]))-(order.indexOf(b[1])<0?99:order.indexOf(b[1])));
const mockups={
 'Urge-Breaker':{mode:'phone',img:'assets/projects/urge-breaker.svg',alt:'Urge Breaker Android application preview placeholder'},
 'Life-Quest':{mode:'desktop',img:'assets/projects/life-quest.svg',label:'life-quest',alt:'Life Quest desktop productivity dashboard preview placeholder'},
 'campus-shield':{mode:'desktop',img:'assets/projects/campus-shield.svg',label:'campus-shield',alt:'CampusShield emergency reporting interface preview placeholder'},
 'ap-dental-clinic':{mode:'dual',img:'assets/projects/ap-dental-desktop.svg',mobileImg:'assets/projects/ap-dental-mobile.svg',label:'ap-dental-clinic',alt:'AP Dental Care desktop website preview placeholder',mobileAlt:'AP Dental Care mobile website preview placeholder'},
 'demo-petshop':{mode:'desktop',img:'assets/projects/pawfect.svg',label:'pawfect',alt:'Pawfect e-commerce storefront preview placeholder'},
 'for-salon':{mode:'desktop',img:'assets/projects/shyn-signature.svg',label:'shyn-signature',alt:'SHYN Signature salon website preview placeholder'}
};
