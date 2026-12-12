export type Project = { name:string; kind:string; year?:string; desc:string; highlights?:string[]; stack:string[]; tint:string; visual:number; image?:string; demo?:string; repo?:string };
export const profile = {
 name:'Dinesh Birlangi',
 role:'Full-stack developer & AI product developer',
 bio:'I build full-stack interfaces and AI products. For Sunday, my Python voice assistant, I brought together speech recognition, real-time voice replies, conversation memory, and app automation.',
 foundations:'What I’ve studied: business analysis, data analytics, and NoSQL database fundamentals.',
 portraitColor:'images/portrait-color-subject.webp',
 aboutCutout:'images/about-cutout.webp',
 portrait:'images/portrait.webp', // Black-and-white photo supplied for the private portfolio.
 email:'dineshbirlangi0@gmail.com',
 github:'https://github.com/mr-Dinesh-pro',
 linkedin:'https://linkedin.com/in/birlangi-dinesh',
 resume:'documents/Dinesh-Birlangi-Resume.pdf'
};
export const chapters = ['Introduction','About','Education','Experience','Projects','Skills','Contact','Services','Development Process'];
const curated:Project[] = [
 {name:'AI Website Builder',kind:'AI product',desc:'An AI-powered builder that turns briefs into editable websites. My work includes generation, website customization, and tracking API usage and credits.',stack:['Next.js','TypeScript','Claude API'],tint:'#aabaff',visual:0},
 {name:'Eco-City',kind:'Civic technology',desc:'A waste management project that connects citizen reports with an officer dashboard. Residents can share a location and a photo with each report.',highlights:['The web demo tracks collection progress across zones, worker assignments, and pending complaints.','The broader project explored a resident reporting flow with location and photo attachments.'],demo:'https://mr-dinesh-pro.github.io/Eco_City/',stack:['Kotlin','Web','GPS'],tint:'#bcdeab',visual:1,image:'projects/eco.webp'},
 {name:'EV-Qroute',kind:'Route optimization',desc:'An EV charging route-planning prototype built with a team at a hackathon. We demonstrated a trip from Visakhapatnam to Amaravati.',stack:['Routing','EV charging','Optimization'],tint:'#a2dcff',visual:2},
 {name:'MEDAI',kind:'AI assistant',desc:'A medical information assistant prototype. It is a learning project, not a diagnostic or clinical tool.',stack:['Python','AI','Prototyping'],tint:'#fbb8c8',visual:3},
 {name:'CropBot AI',kind:'Conversational AI',desc:'A question-and-answer assistant for crop information. I started with an offline prototype and later added a database.',highlights:['The documented prototype uses FastAPI and a static JSON knowledge base.','A trained model recommends crops from submitted inputs.'],stack:['Python','FastAPI','Machine learning'],tint:'#d9e9a5',visual:4,image:'projects/crop.webp'},
 {name:'Employee Management Dashboard',kind:'Web application',desc:'NEXHR is a front-end dashboard with searchable employee records and create, edit, and delete flows backed by mock APIs.',highlights:['The public demo starts with 248 mock employee records.','Changes persist in browser storage; it is a frontend demo, not a live HR backend.'],stack:['Next.js','TypeScript','Tailwind CSS'],tint:'#b6b9ff',visual:5,demo:'https://emsnexhr.vercel.app/'},
 {name:'Rayan Pay',kind:'Bilingual interface',desc:'I translated a Saudi payment product design into a responsive Next.js app, with English and right-to-left Arabic layouts.',highlights:['English and Arabic use separate routes with their own document direction.','The layout pairs Inter with IBM Plex Sans Arabic.'],stack:['Next.js','TypeScript','Arabic RTL'],tint:'#ead1a9',visual:6},
 {name:'Speech Recognition System',kind:'Speech AI',desc:'Experiments with Whisper and IndicConformer for Telugu transcription, using word error rate to compare outputs.',stack:['Python','Whisper','IndicConformer','WER'],tint:'#bbd4ff',visual:7},
 {name:'Heart Disease Risk Analysis',kind:'Data science',desc:'An exploratory analysis of the UCI Heart Disease dataset and a logistic regression baseline. The notebook examines clinical features and evaluates a classification workflow. This is an educational project, not a diagnostic tool.',highlights:['Explored features such as age, blood pressure, and cholesterol with visualizations.','Trained and evaluated a logistic regression baseline.'],stack:['Python','Pandas','Scikit-learn'],tint:'#f3a6b7',visual:8},
 {name:'The Engineers Academy',kind:'Education website',desc:'An e-learning website project that presents engineering education content in a dedicated online experience.',highlights:['The demo includes course pages, quizzes, and mini games.'],demo:'https://mr-dinesh-pro.github.io/The_Engineers_Acadamy/',stack:['Web development','Education'],tint:'#c0c6ff',visual:9}
];
const publicSources=[null,"https://github.com/mr-Dinesh-pro/Eco_City","https://github.com/mr-Dinesh-pro/Ev-qroute_Demo","https://github.com/mr-Dinesh-pro/MEDAI","https://github.com/mr-Dinesh-pro/cropbot.ai","https://github.com/mr-Dinesh-pro/ems.nexhr","https://github.com/mr-Dinesh-pro/rayan_pay",null,"https://github.com/mr-Dinesh-pro/heart-risk-analysis","https://github.com/mr-Dinesh-pro/The_Engineers_Acadamy"] as const;
export const projects = curated.map((p,i):Project=>({...p,repo:publicSources[i]??undefined,image:'projects/cover-'+i+'.webp'}));
export const education=[
 ['B.Tech · Computer Science (Data Science)','Dadi Institute of Engineering and Technology','2022–2026'],
 ['Applied learning','ExcelR, Datavalley, Eduskills, Altair and Python full-stack training','Internships & certifications'],
];
export const experience = [
 {org:'Data Valley.ai',role:'AI/ML & Data Science Trainee',period:'Jun–Aug 2024',kind:'Internship',summary:'Practiced data preprocessing, visualization, and model training through applied machine learning workflows.',tags:['Data Science','Machine Learning'],ink:'#526bb4',paper:'#e6ebff'},
 {org:'ExcelR',role:'Virtual Internship',period:'Jul 2024 · 6 weeks',kind:'Internship',summary:'Completed a six-week internship as part of my applied technical training.',tags:['Applied Training'],ink:'#a64a39',paper:'#fee6dc'},
 {org:'EduSkills',role:'Intelligent Automation',period:'Jul–Sep 2024',kind:'Virtual Internship',summary:'Focused on intelligent automation during a virtual internship.',tags:['Automation'],ink:'#316e6d',paper:'#d9f0ea'},
 {org:'Altair',role:'Data Science',period:'Oct–Dec 2024',kind:'Virtual Internship',summary:'Focused on data science during an Altair virtual internship.',tags:['Data Science'],ink:'#665289',paper:'#eae0fa'},
 {org:'Python Full-Stack',role:'Full-Stack Development Training',period:'Apr–Jun 2025',kind:'Training',summary:'Completed applied training in Python full-stack development.',tags:['Python','Web Development'],ink:'#967033',paper:'#f9eccd'},
 {org:'Data Pro Pvt. Ltd.',role:'Generative AI Engineer Trainee',period:'Jun–Aug 2025',kind:'Internship',summary:'Worked on generative AI model development and deployment, using Google Colab for machine learning workflows.',tags:['Generative AI','Google Colab'],ink:'#425a7a',paper:'#e2ebf3'},
 {org:'FarmVaidya.ai',role:'AI Internship',period:null,kind:'Internship',summary:'Interned at an AI startup focused on agriculture.',tags:['AI','Agriculture'],ink:'#466b47',paper:'#e0efca'},
 {org:'Sam&Co Pvt Ltd',role:'Full-Stack Developer',period:'Present',kind:'Current role',summary:'Build AI website-generation and customization workflows, integrate APIs, and develop bilingual Next.js interfaces with Arabic RTL support.',tags:['Next.js','API Integration','AI Products'],ink:'#5f4aa9',paper:'#e9e3ff'}
] as const;
export const skills=[
 ['Full-stack development','React, Next.js, Tailwind CSS, Flask'],
 ['Languages','Python, JavaScript, TypeScript'],
 ['Artificial intelligence','Machine learning, BERT, Whisper, Claude API, PyTorch'],
 ['Data science','Pandas, NumPy, Scikit-learn'],
 ['Backend & databases','SQL, Flask, REST APIs'],
 ['Developer tools','Git, GitHub, Docker, Vercel']
];
