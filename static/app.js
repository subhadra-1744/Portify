const $ = (s, r=document) => r.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const groups = [
["Technology & IT",[
["software-developer","Software Developer","TECH / BUILD","Selected Builds","Tools of the trade","Code is a craft. Great products are the proof.","From idea to interface, I turn complex problems into useful digital experiences.","⌘"],
["data-analyst","Data Analyst","DATA / INSIGHT","Selected Analyses","Analytics toolkit","Behind every useful number is a better question.","I explore data, uncover patterns and translate findings into decisions.","▥"],
["data-scientist","Data Scientist","DATA / DISCOVERY","Research & Experiments","Modeling toolkit","Curiosity is the first step in every model.","I use data and experimentation to understand complex problems.","◌"],
["ai-ml-engineer","AI / ML Engineer","INTELLIGENCE / SYSTEMS","Models & Experiments","AI toolkit","Intelligence begins with a question worth solving.","I build and explore intelligent systems through practical experimentation.","✳"],
["cybersecurity-analyst","Cybersecurity Analyst","SECURITY / DEFENCE","Labs & Assessments","Security toolkit","Trust is built by protecting what matters.","I focus on identifying risk, strengthening systems and learning how threats evolve.","⛨"],
["cloud-devops","Cloud / DevOps Engineer","CLOUD / RELIABILITY","Infrastructure Projects","Cloud toolkit","Make it reliable. Make it repeatable. Make it scale.","I work across automation, infrastructure and dependable delivery.","☁"],
["ui-ux-designer","UI/UX Designer","DESIGN / EXPERIENCE","Selected Case Studies","Design toolkit","Good design makes the complicated feel natural.","I shape thoughtful digital experiences around people, context and purpose.","✳"],
["it-support","IT Support Specialist","TECH / ENABLEMENT","Solutions & Support","Technical toolkit","Technology works best when it works for everyone.","I help people and teams solve technical problems with clarity and care.","⌁"],
["database-admin","Database Administrator","DATA / SYSTEMS","Database Work","Database toolkit","Every dependable application starts with dependable data.","I care about structured, secure and reliable data systems.","▤"],
["technical-writer","Technical Writer","WORDS / SYSTEMS","Documentation Samples","Writing toolkit","Clarity is a feature.","I turn complex ideas and workflows into documentation people can actually use.","Aa"]
]],
["Business & Management",[
["business-analyst","Business Analyst","BUSINESS / STRATEGY","Business Case Studies","Core competencies","Better questions lead to better business decisions.","I connect business needs, people and evidence to improve how work gets done.","↗"],
["business-development","Business Development Professional","GROWTH / PARTNERSHIPS","Growth Initiatives","Business toolkit","Relationships create opportunities. Insight turns them into growth.","I build connections and identify opportunities that create lasting value.","＋"],
["marketing","Marketing Professional","BRAND / STORY","Campaigns & Strategy","Marketing toolkit","A meaningful story gives a brand its direction.","I bring together audience insight, creative thinking and clear communication.","◎"],
["digital-marketer","Digital Marketing Specialist","DIGITAL / REACH","Campaign Portfolio","Digital toolkit","Reach is a metric. Relevance is the real achievement.","I explore digital channels, content and performance to connect brands with people.","↗"],
["hr-professional","Human Resources Professional","PEOPLE / CULTURE","People Initiatives","People toolkit","Great workplaces are built through people, not policies alone.","I care about thoughtful people practices and positive employee experiences.","♡"],
["project-coordinator","Project Coordinator","DELIVERY / MOMENTUM","Projects & Delivery","Coordination toolkit","Progress happens when people, priorities and plans align.","I bring structure to moving parts and help teams deliver with confidence.","◷"],
["operations-analyst","Operations Analyst","OPERATIONS / FLOW","Process Improvements","Operations toolkit","Small improvements can change the whole system.","I look for patterns and practical ways to make processes work better.","⌁"],
["sales-professional","Sales Professional","SALES / RELATIONSHIPS","Sales Highlights","Sales toolkit","Listen first. Understand the need. Create value.","I build trust-based relationships and focus on meaningful customer outcomes.","↗"],
["product-manager","Product Manager","PRODUCT / DIRECTION","Product Case Studies","Product toolkit","The best products solve the right problem beautifully.","I connect user needs, business goals and execution to move products forward.","◈"],
["entrepreneur","Entrepreneur","VENTURE / POSSIBILITY","Ventures & Initiatives","Founder toolkit","Ideas become real when someone decides to build.","I enjoy turning opportunities into practical initiatives and learning through action.","✦"]
]],
["Creative & Design",[
["graphic-designer","Graphic Designer","VISUAL / IDENTITY","Selected Visual Work","Creative toolkit","Make it meaningful. Make it memorable.","I use visual systems, composition and craft to communicate ideas.","✳"],
["video-editor","Video Editor","FILM / RHYTHM","Selected Films","Editing toolkit","Every frame has a purpose. Every cut has a feeling.","I shape stories through pacing, sound, visuals and thoughtful editing.","▶"],
["motion-designer","Motion Graphics Designer","MOTION / FORM","Motion Reel","Motion toolkit","Bring ideas to life, one frame at a time.","I combine movement, timing and visual storytelling to create engaging work.","◉"],
["photographer","Photographer","IMAGE / LIGHT","Selected Photography","Photography toolkit","A moment becomes a story when you learn how to see it.","I explore people, places and details through light, framing and perspective.","◌"],
["content-creator","Content Creator","CONTENT / CULTURE","Featured Content","Creator toolkit","Create with intention. Connect with people.","I develop content that informs, entertains and builds genuine connection.","✦"],
["animator","Animator","ANIMATION / STORY","Animation Showreel","Animation toolkit","A little movement can give an idea a whole new life.","I bring characters, objects and concepts to life through motion and timing.","◉"],
["fashion-designer","Fashion Designer","FASHION / FORM","Collections & Concepts","Design toolkit","Personal style is a language without words.","I explore silhouette, material and detail to express ideas through design.","✧"],
["illustrator","Illustrator","ART / IMAGINATION","Illustration Gallery","Art toolkit","Draw a new perspective.","I translate ideas and observations into expressive visual work.","✎"],
["interior-designer","Interior Designer","SPACE / LIVING","Interior Projects","Design toolkit","A space should feel as good as it functions.","I think about people, materials and atmosphere when shaping spaces.","⌂"],
["copywriter","Copywriter","WORDS / IMPACT","Writing Portfolio","Writing toolkit","The right words make people stop, think and act.","I use language, research and storytelling to make messages clear and memorable.","Aa"]
]],
["Education & Research",[
["teacher","Teacher","EDUCATION / GROWTH","Teaching & Learning","Subjects & skills","A good teacher makes room for curiosity.","I aim to make learning clear, engaging and connected to the world beyond the classroom.","✎"],
["lecturer","College Lecturer","ACADEMIA / LEARNING","Teaching & Academic Work","Areas of expertise","Knowledge grows when it is shared.","I bring subject knowledge and a learner-focused approach to teaching.","▤"],
["researcher","Academic Researcher","RESEARCH / INQUIRY","Research & Publications","Research toolkit","Ask carefully. Investigate deeply. Share openly.","I explore questions through structured inquiry, evidence and continuous learning.","⌕"],
["research-assistant","Research Assistant","RESEARCH / SUPPORT","Research Contributions","Research toolkit","Every discovery is supported by careful work.","I contribute to research through organized investigation and attention to detail.","⌕"],
["subject-expert","Subject Matter Expert","KNOWLEDGE / PRACTICE","Knowledge & Work Samples","Areas of expertise","Expertise becomes valuable when it helps others.","I apply focused subject knowledge to explain, guide and solve problems.","✦"],
["education-creator","Educational Content Creator","LEARNING / MEDIA","Learning Content","Content toolkit","Make learning something people want to return to.","I create accessible learning content that helps ideas stick.","▶"],
["instructional-designer","Instructional Designer","LEARNING / DESIGN","Learning Experiences","Design toolkit","Design the learning, not just the lesson.","I structure learning experiences around clear outcomes and learner needs.","◈"],
["tutor","Online Tutor","LEARNING / CONNECTION","Teaching Portfolio","Subjects & skills","Every learner deserves a path that makes sense to them.","I support learners through clear explanations and adaptable teaching.","✎"]
]],
["Finance & Administration",[
["accountant","Accountant","FINANCE / PRECISION","Accounting Experience","Finance toolkit","Accuracy builds confidence.","I value clear records, careful analysis and dependable financial processes.","▤"],
["financial-analyst","Financial Analyst","FINANCE / INSIGHT","Analysis & Reports","Finance toolkit","Numbers tell a story. Analysis gives it context.","I examine financial information to understand performance and support decisions.","↗"],
["banking","Banking Professional","FINANCE / TRUST","Experience & Highlights","Banking toolkit","Trust is the foundation of every financial relationship.","I focus on responsible service, accuracy and customer understanding.","▣"],
["auditor","Auditor","ASSURANCE / DETAIL","Audit & Compliance Work","Audit toolkit","Confidence comes from looking closer.","I approach processes with objectivity, care and a commitment to reliable evidence.","⌕"],
["tax-consultant","Tax Consultant","TAX / GUIDANCE","Tax & Compliance Work","Tax toolkit","Make complexity easier to navigate.","I help make tax-related information and processes more understandable.","▤"],
["admin-executive","Administrative Executive","ADMIN / ORGANIZATION","Administrative Work","Administrative toolkit","Good organization makes great work possible.","I keep information, processes and priorities moving smoothly.","▦"],
["office-manager","Office Manager","WORKPLACE / OPERATIONS","Operations Highlights","Management toolkit","A well-run workplace creates space for better work.","I coordinate the details that help people and operations thrive.","⌂"],
["data-entry","Data Entry Specialist","DATA / ACCURACY","Data & Process Work","Tools & skills","Careful details create dependable information.","I focus on accurate information handling and consistent processes.","▤"]
]],
["General & Professional",[
["student","Student / Fresher","POTENTIAL / IN PROGRESS","Projects & Highlights","Skills & tools","Every expert was once a beginner.","I am building my skills through learning, practice and hands-on experiences.","✦"],
["freelancer","Freelancer","INDEPENDENT / CREATIVE","Client Work & Services","Services & skills","Good work travels through good relationships.","I bring adaptable skills and a practical mindset to each project I take on.","↗"],
["general-professional","General Professional","PROFILE / EXPERIENCE","Selected Work & Achievements","Core competencies","A thoughtful approach makes a difference in every role.","I bring a dependable, curious and collaborative approach to my work.","✦"],
["customer-support","Customer Support Executive","CUSTOMER / CARE","Customer Experience Highlights","Support toolkit","Every interaction is an opportunity to build trust.","I enjoy helping people find clear answers and positive solutions.","♡"],
["crm","Customer Relationship Manager","RELATIONSHIPS / VALUE","Client Relationship Highlights","CRM toolkit","Strong relationships are built one interaction at a time.","I focus on understanding customer needs and creating lasting relationships.","♡"],
["admin-assistant","Administrative Assistant","ADMIN / SUPPORT","Administrative Experience","Administrative toolkit","The details matter. The people matter more.","I support teams through thoughtful coordination and organized execution.","▦"],
["virtual-assistant","Virtual Assistant","REMOTE / ENABLEMENT","Services & Work Samples","Tools & skills","Make distance feel effortless.","I provide organized, flexible support that helps people focus on their priorities.","⌁"],
["career-changer","Career Changer","NEXT / CHAPTER","Transferable Experience","Transferable skills","Your next chapter can build on everything before it.","I am bringing transferable strengths into a new direction with curiosity and commitment.","✦"],
["multi-skilled","Multi-skilled Professional","VERSATILE / WORK","Selected Work & Achievements","Core skills","Different skills. One thoughtful approach.","I combine varied experiences and practical skills to contribute across different kinds of work.","✦"]
]]
];
const PROF = Object.fromEntries(groups.flatMap(g=>g[1].map(a=>[a[0],{id:a[0],label:a[1],eyebrow:a[2],work:a[3],skills:a[4],quote:a[5],bio:a[6],symbol:a[7],category:g[0]}])));
const THEMES={
 "role-signature":{label:"Role Signature (Unique)"},
 "roux-kinetic":{label:"Roux Kinetic Noir",bg:"#070709",panel:"#111115",ink:"#ffffff",muted:"#a1a1aa",accent:"#ff3d00",line:"#27272d",wash:"#29120d",grad:"linear-gradient(135deg,#09090b,#7f1d1d 55%,#ff3d00)"},
 "umbra-dark":{label:"Umbra Studio Dark",bg:"#0c0e13",panel:"#141821",ink:"#f4f7fb",muted:"#8e9bb0",accent:"#5eead4",line:"#232a38",wash:"#13292b",grad:"linear-gradient(135deg,#0f172a,#115e59 58%,#5eead4)"},
 "eldon-prism":{label:"Eldon Neon Prism",bg:"#0b071a",panel:"#150f2e",ink:"#fbf8ff",muted:"#ad9fd1",accent:"#f43f5e",line:"#2e2154",wash:"#36142d",grad:"linear-gradient(135deg,#1e1b4b,#be185d 55%,#f43f5e)"},
 "oraiste-editorial":{label:"Oráiste Kinetic Gold",bg:"#110e0b",panel:"#1c1712",ink:"#faf6ef",muted:"#ab9c8a",accent:"#f59e0b",line:"#332a20",wash:"#2e2110",grad:"linear-gradient(135deg,#1c1917,#92400e 58%,#f59e0b)"},
 "kalium-swiss":{label:"Kalium Crisp Studio",bg:"#f8f9fa",panel:"#ffffff",ink:"#111315",muted:"#5c6470",accent:"#2563eb",line:"#e2e6ec",wash:"#e8effe",grad:"linear-gradient(135deg,#0f172a,#1d4ed8 58%,#60a5fa)"},
 "ohio-terracotta":{label:"Ohio Warm Atelier",bg:"#f5efe8",panel:"#fffdf9",ink:"#241b16",muted:"#78685f",accent:"#c2410c",line:"#e6dbd0",wash:"#fde8dc",grad:"linear-gradient(135deg,#431407,#c2410c 58%,#fb923c)"},
 aurora:{label:"Aurora",bg:"#080d19",panel:"#111a2c",ink:"#f4f7ff",muted:"#aab6ce",accent:"#80f0d0",line:"#29354b",wash:"#172d39",grad:"linear-gradient(125deg,#123a48,#3455a4 58%,#7b4fa1)"},
 atelier:{label:"Atelier",bg:"#f2eee7",panel:"#fffdf8",ink:"#24211d",muted:"#756d63",accent:"#b45f43",line:"#ded5c9",wash:"#f1e2d7",grad:"linear-gradient(125deg,#432e28,#a95b40 58%,#d39b73)"},
 electric:{label:"Electric",bg:"#100d20",panel:"#1c1731",ink:"#faf7ff",muted:"#b9afd0",accent:"#d6ff4f",line:"#393052",wash:"#2a2542",grad:"linear-gradient(125deg,#31206c,#8b3de0 55%,#d83d91)"},
 minimal:{label:"Swiss Minimal",bg:"#f5f6f4",panel:"#ffffff",ink:"#171b1a",muted:"#68716d",accent:"#246b58",line:"#dce3df",wash:"#e5f0eb",grad:"linear-gradient(125deg,#172e29,#246b58 58%,#86a99a)"},
 obsidian:{label:"Obsidian Gold",bg:"#09090b",panel:"#131317",ink:"#fafaf9",muted:"#a1a1aa",accent:"#f5c451",line:"#27272f",wash:"#1c1912",grad:"linear-gradient(125deg,#18181b,#3b2f12 60%,#9a6f1f)"},
 cobalt:{label:"Cobalt Studio",bg:"#0b132b",panel:"#14213d",ink:"#f8fafc",muted:"#94a3b8",accent:"#38bdf8",line:"#263859",wash:"#172a4a",grad:"linear-gradient(125deg,#0f172a,#1d4ed8 58%,#0ea5e9)"},
 "cyber-emerald":{label:"Cyber Emerald",bg:"#04100b",panel:"#0a1f16",ink:"#eafff4",muted:"#7eb89b",accent:"#00ff9d",line:"#173b2b",wash:"#0c2b1e",grad:"linear-gradient(125deg,#022c22,#059669 58%,#00ff9d)"},
 "midnight-velvet":{label:"Midnight Velvet",bg:"#140914",panel:"#220f22",ink:"#fff2fc",muted:"#c799c4",accent:"#ff4d9d",line:"#3d1d3d",wash:"#361433",grad:"linear-gradient(125deg,#3b0764,#be185d 58%,#ff4d9d)"},
 "nordic-frost":{label:"Nordic Frost",bg:"#eef4f8",panel:"#ffffff",ink:"#0f1b29",muted:"#566a80",accent:"#0284c7",line:"#d2e0eb",wash:"#e0f2fe",grad:"linear-gradient(125deg,#0c4a6e,#0284c7 58%,#7dd3fc)"},
 "vaporwave-neon":{label:"Vaporwave Neon",bg:"#0b061d",panel:"#160d36",ink:"#f5f3ff",muted:"#a999de",accent:"#00f5d4",line:"#2f1f66",wash:"#231652",grad:"linear-gradient(125deg,#2e1065,#db2777 55%,#00f5d4)"},
 "monochrome-noir":{label:"Monochrome Noir",bg:"#0a0a0a",panel:"#151515",ink:"#fafafa",muted:"#969696",accent:"#ffffff",line:"#2c2c2c",wash:"#222222",grad:"linear-gradient(125deg,#000000,#262626 60%,#525252)"},
 "forest-sage":{label:"Forest Sage",bg:"#f1f5f0",panel:"#fbfdfb",ink:"#152218",muted:"#586c5c",accent:"#15803d",line:"#d3e0d5",wash:"#dcfce7",grad:"linear-gradient(125deg,#052e16,#15803d 58%,#4ade80)"}
};
const REVEAL_OPTIONS={
 "role-default":"Role Unique (Auto)",
 "glitch-snap":"Glitch Snap",
 "curtain-unveil":"Curtain Unveil",
 "perspective-flip":"3D Perspective Flip",
 "blur-focus":"Camera Blur Focus",
 "elastic-spring":"Elastic Spring",
 "blueprint-draw":"Blueprint Draw",
 "neural-fade":"Neural Glow Fade",
 "tabular-pop":"Tabular Snap Pop",
 "slide-cascade":"Dual Slide Cascade",
 "ink-settle":"Editorial Ink Settle",
 "horizon-zoom":"Horizon Zoom",
 "skew-drop":"Kinetic Skew Drop"
};
const MOTION_OPTIONS={
 "role-default":"Role Unique (Auto)",
 "matrix-drift":"Matrix Grid Drift",
 "radar-sweep":"SOC Radar Sweep",
 "float-orb":"Gallery Float & Sway",
 "scan-beam":"Laser Scanline Beam",
 "pulse-aura":"Ambient Aura Pulse",
 "ticker-glide":"Telemetry Bar Glide",
 "shimmer-line":"Vector Line Draw",
 "breathing-mesh":"Mesh Hue Breathe",
 "orbit-spin":"Geometric Orbit Spin",
 "wave-shimmer":"Editorial Wave Shimmer",
 "kinetic-marquee":"Kinetic Ticker Pulse",
 "card-breathe":"Card Elevation Breathe",
 "none":"Static (No Motion)"
};
const HOVER_OPTIONS={
 "role-default":"Role Unique (Auto)",
 "tilt-3d":"3D Perspective Tilt",
 "brutal-snap":"Brutalist Offset Snap",
 "lift-glow":"Luminous Lift & Glow",
 "border-trace":"Cyber Border Trace",
 "underline-sweep":"Editorial Rule Sweep",
 "scale-focus":"Zoom Focus"
};
const GRADE_OPTIONS={
 "role-default":"Role Unique (Auto)",
 "cinema-teal":"Cinema Teal",
 "emerald-matrix":"Emerald Matrix",
 "cyber-neon":"Cyber Neon",
 "warm-film":"Warm 35mm Film",
 "noir-gold":"Noir Gold",
 "arctic-blue":"Arctic Blue",
 "velvet-rose":"Velvet Rose",
 "amber-studio":"Amber Studio",
 "editorial-bw":"Editorial B&W",
 "crisp-daylight":"Crisp Daylight"
};
const state={view:"auth",authTab:"login",authReady:false,user:null,authConfig:{googleClientId:"",googleEnabled:false,dbMode:"sqlite",sheetsEnabled:false},dashboard:null,portfolioId:null,editProfileOpen:false,savingProfile:false,profileMsg:"",pendingAvatar:undefined,tab:"upload",raw:"",parsed:null,data:null,profession:"student",theme:"role-signature",themeLocked:false,revealAnim:"role-default",ambientMotion:"role-default",hoverEffect:"role-default",colorGrade:"role-default",photo:"",projects:[{title:"",description:"",tools:""}],error:"",loading:false};
const DOMAIN_TO_PROF={"software-engineering":"software-developer","data-ai":"data-analyst","design-ux":"ui-ux-designer","cybersecurity":"cybersecurity-analyst","cloud-devops":"cloud-devops","business-operations":"business-analyst","video-motion":"video-editor"};
const DOMAIN_DEFAULT_THEME={tech:"aurora",creative:"atelier",business:"minimal",academic:"atelier",finance:"obsidian",general:"cobalt"};
const app=$("#app");
const opts=selected=>groups.map(g=>`<optgroup label="${esc(g[0])}">${g[1].map(p=>`<option value="${p[0]}" ${p[0]===selected?"selected":""}>${esc(p[1])}</option>`).join("")}</optgroup>`).join("");
const comma=v=>String(v||"").split(",").map(x=>x.trim()).filter(Boolean);
const lines=v=>String(v||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
function infer(text){let t=String(text||"").toLowerCase(),best="student",score=0;for(const [id,p] of Object.entries(PROF)){let words=[p.label.toLowerCase(),...p.skills.toLowerCase().split(/[ &/]+/).filter(x=>x.length>3)];let s=words.reduce((n,w)=>n+(t.includes(w)?1:0),0);if(s>score){best=id;score=s;}}return best;}
function data(){
  let d=state.data||{}, u=state.user||{};
  return {
    ...d,
    name:d.name||u.full_name||"Your Name",
    role:d.role||u.headline||PROF[state.profession].label,
    email:d.email||u.email||"",
    phone:d.phone||u.phone||"",
    location:d.location||u.location||"",
    website:d.website||u.website||"",
    linkedin:d.linkedin||u.linkedin||"",
    github:d.github||u.github||"",
    bio:d.bio||u.bio||"",
    skills:d.skills||[],projects:d.projects||[],experience:d.experience||[],certifications:d.certifications||[],achievements:d.achievements||[],languages:d.languages||[],strengths:d.strengths||[],hobbies:d.hobbies||[]
  };
}
const BRAND_HTML=`<img class="brand-icon" src="/static/portify-icon.png?v=2" alt="Portify"> portify<span>®</span>`;
function resizeImageToDataUrl(file, maxDim=512){
  return new Promise((resolve,reject)=>{
    if(!file)return reject(new Error("No file selected."));
    if(file.size>6*1024*1024)return reject(new Error("Choose an image under 6 MB."));
    const r=new FileReader();
    r.onerror=()=>reject(new Error("Could not read image."));
    r.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error("Invalid image file."));
      img.onload=()=>{
        const scale=Math.min(1,maxDim/Math.max(img.width,img.height));
        const w=Math.max(1,Math.round(img.width*scale)), h=Math.max(1,Math.round(img.height*scale));
        const canvas=document.createElement("canvas");
        canvas.width=w;canvas.height=h;
        const ctx=canvas.getContext("2d");
        ctx.drawImage(img,0,0,w,h);
        resolve(canvas.toDataURL("image/jpeg",0.88));
      };
      img.src=r.result;
    };
    r.readAsDataURL(file);
  });
}
function render(){
  if(!state.authReady){app.innerHTML=`<div class="auth-boot"><span>Loading Portify Studio…</span></div>`;return;}
  if(!state.user&&state.view!=="auth"){state.view="auth";}
  ({auth:auth,home:home,account:account,resume:resume,manual:manual,portfolio:portfolio}[state.view]||auth)();
}
function userBadgeHtml(){
  if(!state.user)return "";
  const ini=(state.user.full_name||state.user.email||"U").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
  const av=state.user.avatar_url?`<img src="${esc(state.user.avatar_url)}" alt="">`:`<span>${esc(ini)}</span>`;
  return `<div class="user-nav-group"><button type="button" class="user-pill" id="go-account" title="View my account & history">${av}<strong>${esc(state.user.full_name||state.user.email)}</strong><small>My History</small></button><button type="button" class="logout-btn" id="do-logout">Sign out</button></div>`;
}
function bindUserNav(){
  const ga=$("#go-account");if(ga)ga.onclick=()=>{state.view="account";loadDashboard();render();};
  const lo=$("#do-logout");if(lo)lo.onclick=logoutUser;
}
async function bootstrapAuth(){
  try{
    const [cfgRes,meRes]=await Promise.all([fetch("/api/auth/config"),fetch("/api/auth/me")]);
    if(cfgRes.ok)state.authConfig=await cfgRes.json();
    if(meRes.ok){
      const me=await meRes.json();
      if(me.authenticated&&me.user){state.user=me.user;state.view="home";}
      else{state.user=null;state.view="auth";}
    }
  }catch(e){state.view="auth";}
  state.authReady=true;
  render();
}
async function logoutUser(){
  try{await fetch("/api/auth/logout",{method:"POST"});}catch(e){}
  state.user=null;state.dashboard=null;state.portfolioId=null;state.data=null;state.parsed=null;state.photo="";state.editProfileOpen=false;state.pendingAvatar=undefined;state.profileMsg="";state.view="auth";state.error="";
  render();
}
function auth(){
  const isSignup=state.authTab==="signup";
  const cfg=state.authConfig||{};
  app.innerHTML=`<div class="auth-shell">
    <div class="auth-brand-col">
      <a class="brand" href="#">${BRAND_HTML}</a>
      <div class="auth-pitch">
        <span class="kicker"><i></i> PERSONAL PORTFOLIO STUDIO</span>
        <h1>Sign in to your<br><em>creative vault.</em></h1>
        <p>Every portfolio you craft, resume you analyze, and theme you customize is privately stored under your personal account.</p>
        <div class="auth-features">
          <div><b>55+</b><span>Role-specific animated templates</span></div>
          <div><b>Private</b><span>Account-isolated history &amp; drafts</span></div>
          <div><b>Google</b><span>One-click Gmail &amp; email access</span></div>
        </div>
      </div>
    <div class="auth-db-note"><strong></div>
     </div>
    <div class="auth-card-col">
      <div class="auth-card">
        <div class="tab-row">
          <button type="button" id="auth-tab-login" class="${!isSignup?"active":""}">Sign In</button>
          <button type="button" id="auth-tab-signup" class="${isSignup?"active":""}">First-Time Sign Up</button>
        </div>
        <h2>${isSignup?"Create your Portify account":"Welcome back"}</h2>
        <p class="auth-sub">${isSignup?"Sign up to save your portfolios, versions, and history.":"Sign in to access your saved portfolios and history."}</p>
        <form id="auth-form" class="auth-form">
          ${isSignup?`<label>Full Name<input name="full_name" required placeholder="Alex Morgan" autocomplete="name"></label>`:""}
          <label>Email / Gmail<input type="email" name="email" required placeholder="you@gmail.com" autocomplete="email"></label>
          <label>Password<input type="password" name="password" required minlength="6" placeholder="••••••••" autocomplete="${isSignup?"new-password":"current-password"}"></label>
          ${state.error?`<p class="error">${esc(state.error)}</p>`:""}
          <button type="submit" class="btn-primary full" ${state.loading?"disabled":""}>${state.loading?"Please wait…":(isSignup?"Create Account ↗":"Sign In to Studio ↗")}</button>
        </form>
        <div class="auth-divider"><span>OR CONTINUE WITH</span></div>
        <div id="google-signin-wrap" class="google-wrap">
          ${cfg.googleEnabled?`<div id="google-signin-btn"></div>`:`<button type="button" id="google-setup-btn" class="google-fallback-btn"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Continue with Google (Gmail)</button>`}
        </div>
      </div>
    </div>
  </div>`;
  $("#auth-tab-login").onclick=()=>{state.authTab="login";state.error="";render();};
  $("#auth-tab-signup").onclick=()=>{state.authTab="signup";state.error="";render();};
  $("#auth-form").onsubmit=async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    state.loading=true;state.error="";render();
    try{
      const endpoint=isSignup?"/api/auth/signup":"/api/auth/login";
      const payload=isSignup?{full_name:f.get("full_name"),email:f.get("email"),password:f.get("password")}:{email:f.get("email"),password:f.get("password")};
      const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const j=await r.json();
      if(!r.ok)throw Error(j.error||"Authentication failed.");
      state.user=j.user;state.view="home";state.error="";
    }catch(err){state.error=err.message;}
    finally{state.loading=false;render();}
  };
  const gsBtn=$("#google-setup-btn");
  if(gsBtn){gsBtn.onclick=()=>{state.error="Google Sign-In needs GOOGLE_CLIENT_ID in .env (see .env.example). You can sign up with email right above anytime!";render();};}
  if(cfg.googleEnabled&&window.google?.accounts?.id){
    window.google.accounts.id.initialize({
      client_id:cfg.googleClientId,
      callback:async resp=>{
        state.loading=true;state.error="";render();
        try{
          const r=await fetch("/api/auth/google",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({credential:resp.credential})});
          const j=await r.json();
          if(!r.ok)throw Error(j.error||"Google sign-in failed.");
          state.user=j.user;state.view="home";state.error="";
        }catch(err){state.error=err.message;}
        finally{state.loading=false;render();}
      }
    });
    const host=$("#google-signin-btn");
    if(host)window.google.accounts.id.renderButton(host,{theme:"outline",size:"large",width:340,text:"continue_with"});
  }
}
async function loadDashboard(){
  state.loading=true;state.error="";render();
  try{
    const r=await fetch("/api/account/dashboard");
    if(r.status===401){state.user=null;state.view="auth";return;}
    const j=await r.json();
    if(!r.ok)throw Error(j.error||"Could not load account history.");
    state.dashboard=j;state.user=j.user;
  }catch(err){state.error=err.message;}
  finally{state.loading=false;render();}
}
function account(){
  const u=state.user||{};
  const dash=state.dashboard||{portfolios:[],history:[]};
  const items=dash.portfolios||[];
  const hist=dash.history||[];
  const ini=(u.full_name||u.email||"U").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
  app.innerHTML=`<div class="account-shell">
    <nav class="topnav">
      <a class="brand" href="#" id="acc-home-brand">${BRAND_HTML}</a>
      <div class="account-nav-actions">
        <button type="button" class="btn-ghost sm" id="acc-back-home">← Studio Home</button>
        <button type="button" class="btn-primary sm" id="acc-new-folio">+ New Portfolio ↗</button>
        <button type="button" class="logout-btn" id="do-logout">Sign out</button>
      </div>
    </nav>
    <main class="account-main">
      <section class="account-hero-card">
        <div class="account-avatar">${u.avatar_url?`<img src="${esc(u.avatar_url)}" alt="">`:`<span>${esc(ini)}</span>`}</div>
        <div class="account-info">
          <div class="kicker"><i></i> PRIVATE ACCOUNT &amp; DOCUMENTATION VAULT</div>
          <h1>${esc(u.full_name||"Your Account")}</h1>
          <p>${esc(u.email||"")}${u.headline?` · ${esc(u.headline)}`:""} · Signed in via <strong>${esc((u.auth_provider||"email").toUpperCase())}</strong></p>
          <div class="account-hero-btns">
            <button type="button" class="edit-profile-toggle" id="toggle-profile-edit">${state.editProfileOpen?"Close Profile Editor ×":"✎ Edit Profile & Photo"}</button>
          </div>
        </div>
        <div class="account-metrics">
          <div><b>${items.length}</b><span>SAVED PORTFOLIOS</span></div>
          <div><b>${u.login_count||1}</b><span>TOTAL LOGINS</span></div>
          <div><b>${hist.length}</b><span>ACTIVITY LOGS</span></div>
        </div>
      </section>
      ${state.editProfileOpen?`
      <section class="account-panel profile-editor-panel">
        <div class="panel-head"><h2>Edit Your Profile &amp; Photo</h2><span>PRIVATE ACCOUNT DETAILS</span></div>
        <form id="account-profile-form" class="profile-editor-grid">
          <div class="profile-photo-box">
            <div class="profile-photo-preview" id="profile-photo-preview">${(state.pendingAvatar!==undefined?state.pendingAvatar:u.avatar_url)?`<img src="${esc(state.pendingAvatar!==undefined?state.pendingAvatar:u.avatar_url)}" alt="Profile photo">`:`<span>${esc(ini)}</span>`}</div>
            <div class="profile-photo-actions">
              <label class="upload-photo-btn"><input type="file" id="account-avatar-input" accept="image/*">Upload / Change Photo</label>
              <button type="button" class="remove-photo-btn" id="account-avatar-remove">Remove Photo</button>
            </div>
          </div>
          <div class="profile-fields-box">
            <label>Full Name<input name="full_name" required value="${esc(u.full_name||"")}"></label>
            <label>Headline / Role<input name="headline" value="${esc(u.headline||"")}" placeholder="e.g. Data Analyst, Full-Stack Developer"></label>
            <label>Phone<input name="phone" value="${esc(u.phone||"")}" placeholder="+1 555 0100"></label>
            <label>Location<input name="location" value="${esc(u.location||"")}" placeholder="City, Country"></label>
            <label>Website<input name="website" value="${esc(u.website||"")}" placeholder="https://yoursite.com"></label>
            <label>LinkedIn URL<input name="linkedin" value="${esc(u.linkedin||"")}" placeholder="https://linkedin.com/in/..."></label>
            <label>GitHub / Work URL<input name="github" value="${esc(u.github||"")}" placeholder="https://github.com/..."></label>
            <label class="span-two">Short Bio<textarea name="bio" rows="3" placeholder="Tell visitors about your focus and strengths…">${esc(u.bio||"")}</textarea></label>
            <div class="profile-save-row span-two">
              ${state.profileMsg?`<span class="profile-saved-msg">${esc(state.profileMsg)}</span>`:""}
              <button type="submit" class="btn-primary sm" ${state.savingProfile?"disabled":""}>${state.savingProfile?"Saving…":"Save Profile Details ✓"}</button>
            </div>
          </div>
        </form>
      </section>`:""}
      ${state.error?`<p class="error">${esc(state.error)}</p>`:""}
      ${state.loading?`<div class="account-loading">Loading your private documentation &amp; history…</div>`:`
      <div class="account-grid">
        <section class="account-panel">
          <div class="panel-head"><h2>Your Portfolios &amp; Documentation</h2><span>${items.length} TOTAL</span></div>
          ${items.length?`<div class="saved-list">${items.map(item=>`
            <article class="saved-card">
              <div class="saved-top">
                <span class="status-badge ${item.status==="published"?"pub":"draft"}">${esc((item.status||"draft").toUpperCase())}</span>
                <small>${esc((item.updated_at||item.created_at||"").slice(0,16))}</small>
              </div>
              <h3>${esc(item.owner_name||"Untitled Portfolio")}</h3>
              <p>${esc(PROF[item.profession]?.label||item.profession)} · Theme: ${esc(THEMES[item.theme]?.label||item.theme)}</p>
              <div class="saved-actions">
                <button type="button" class="open-saved-btn" data-id="${item.id}">Open in Studio ↗</button>
                ${item.url?`<a href="${esc(item.url)}" target="_blank" rel="noopener">Live Link ↗</a>`:""}
                <button type="button" class="del-saved-btn" data-id="${item.id}">Delete</button>
              </div>
            </article>
          `).join("")}</div>`:`<div class="empty-vault"><p>No portfolios saved yet. Build one from your resume or from scratch!</p><button type="button" class="btn-primary" id="empty-create">Create your first portfolio ↗</button></div>`}
        </section>
        <section class="account-panel">
          <div class="panel-head"><h2>Till-Date Activity History</h2><span>PRIVATE LOG</span></div>
          ${hist.length?`<div class="history-list">${hist.map(h=>`
            <div class="history-row">
              <i></i>
              <div>
                <strong>${esc(h.action.replace(/_/g," ").toUpperCase())}</strong>
                <p>${esc(h.details)}</p>
                <small>${esc((h.created_at||"").slice(0,19))}</small>
              </div>
            </div>
          `).join("")}</div>`:`<p class="muted-note">No activity recorded yet.</p>`}
        </section>
      </div>`}
    </main>
  </div>`;
  $("#acc-home-brand").onclick=$("#acc-back-home").onclick=e=>{e.preventDefault();state.view="home";render();};
  $("#acc-new-folio").onclick=()=>{state.portfolioId=null;state.data=null;state.photo=state.user?.avatar_url||"";state.view="resume";state.error="";render();};
  if($("#empty-create"))$("#empty-create").onclick=()=>{state.portfolioId=null;state.data=null;state.photo=state.user?.avatar_url||"";state.view="resume";state.error="";render();};
  $("#do-logout").onclick=logoutUser;
  const tgEdit=$("#toggle-profile-edit");
  if(tgEdit)tgEdit.onclick=()=>{state.editProfileOpen=!state.editProfileOpen;state.pendingAvatar=undefined;state.profileMsg="";render();};
  const avInput=$("#account-avatar-input");
  if(avInput)avInput.onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    try{state.pendingAvatar=await resizeImageToDataUrl(f,512);state.error="";render();}
    catch(err){state.error=err.message;render();}
  };
  const avRem=$("#account-avatar-remove");
  if(avRem)avRem.onclick=()=>{state.pendingAvatar="";render();};
  const profForm=$("#account-profile-form");
  if(profForm)profForm.onsubmit=async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    state.savingProfile=true;state.error="";state.profileMsg="";render();
    try{
      const payload={
        full_name:f.get("full_name"),
        headline:f.get("headline"),
        phone:f.get("phone"),
        location:f.get("location"),
        website:f.get("website"),
        linkedin:f.get("linkedin"),
        github:f.get("github"),
        bio:f.get("bio")
      };
      if(state.pendingAvatar!==undefined)payload.avatar_url=state.pendingAvatar;
      const r=await fetch("/api/account/profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(r.status===401){state.user=null;state.view="auth";render();return;}
      const j=await r.json();
      if(!r.ok)throw Error(j.error||"Could not update profile.");
      state.user=j.user;
      state.pendingAvatar=undefined;
      state.profileMsg="Profile saved ✓";
      if(state.user.avatar_url&&!state.photo)state.photo=state.user.avatar_url;
      loadDashboard();
    }catch(err){state.error=err.message;}
    finally{state.savingProfile=false;render();}
  };
  document.querySelectorAll(".open-saved-btn").forEach(btn=>{
    btn.onclick=()=>{
      const item=items.find(x=>String(x.id)===btn.dataset.id);
      if(!item)return;
      state.portfolioId=item.id;
      state.profession=item.profession||"student";
      state.theme=item.theme||"role-signature";
      state.themeLocked=(state.theme!=="role-signature");
      const co=item.custom_options||{};
      state.revealAnim=co.revealAnim||"role-default";
      state.ambientMotion=co.ambientMotion||"role-default";
      state.hoverEffect=co.hoverEffect||"role-default";
      state.colorGrade=co.colorGrade||"role-default";
      state.data=normalize(item.profile_data||{name:item.owner_name});
      state.photo=item.profile_data?.photo||state.user?.avatar_url||"";
      state.view="portfolio";render();
    };
  });
  document.querySelectorAll(".del-saved-btn").forEach(btn=>{
    btn.onclick=async()=>{
      if(!confirm("Delete this portfolio from your account?"))return;
      const r=await fetch(`/api/account/portfolios/${btn.dataset.id}`,{method:"DELETE"});
      if(r.ok)loadDashboard();
    };
  });
}
function home(){app.innerHTML=`<div class="landing"><nav class="topnav"><a class="brand" href="#">${BRAND_HTML}</a><span class="navnote">YOUR WORK, WITH A POINT OF VIEW.</span>${userBadgeHtml()}</nav><section class="landing-hero"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-copy"><div class="kicker"><i></i> THE PERSONAL PORTFOLIO STUDIO</div><h1>Don't just show<br>what you do.<br><em>Make them feel it.</em></h1><p>Distinctive, profession-aware portfolios shaped around your work, your personality and the next opportunity.</p><div class="hero-actions"><button class="btn-primary" id="go-resume">Build from resume <span>↗</span></button><button class="btn-ghost" id="go-manual">Start from scratch</button><button class="btn-ghost" id="go-history-hero">My Account &amp; History</button></div><div class="proofline"><span>✳ 55+ unique role templates</span><span>✳ Private account vault</span><span>✳ Live portfolio publishing</span></div></div><div class="hero-art"><div class="art-glow"></div><div class="art-window"><div class="window-bar"><i></i><i></i><i></i><span>YOUR NEXT CHAPTER / 001</span></div><div class="window-content"><div class="art-label">CREATIVE PRACTICE — 2026</div><div class="art-big">Ideas<br><em>in motion.</em></div><div class="art-line"></div><div class="art-bottom"><span>SELECTED WORK<br>VOL. 01</span><b>↗</b></div></div></div><div class="floating-note note-a">01 / MAKE IT YOURS</div><div class="floating-note note-b">A portfolio with a pulse ✳</div></div></section><section class="marquee"><div>ENGINEERS ✳ EDUCATORS ✳ CREATORS ✳ STRATEGISTS ✳ ANALYSTS ✳ MAKERS ✳ </div></section><section class="path-section" id="create"><div class="section-head"><span class="kicker">ONE STUDIO. MANY DIRECTIONS.</span><h2>Your profession.<br><em>Your own visual language.</em></h2><p>Portify adapts the experience to the kind of work you do.</p></div><div class="category-grid">${groups.map((g,i)=>`<div class="category-tile" style="--tile:${i}"><span>0${i+1} / ${esc(g[0])}</span><b>${g[1].length.toString().padStart(2,"0")}</b><small>PROFESSIONS</small><i>${["⌘","↗","✳","✎","▤","✦"][i]}</i></div>`).join("")}</div><div class="bottom-prompt"><span>READY WHEN YOU ARE.</span><button id="go-resume-2">Create your portfolio ↗</button></div></section></div>`;
bindUserNav();$("#go-history-hero").onclick=()=>{state.view="account";loadDashboard();render();};$("#go-resume").onclick=$("#go-resume-2").onclick=()=>{state.portfolioId=null;if(!state.photo&&state.user?.avatar_url)state.photo=state.user.avatar_url;state.view="resume";state.error="";render();};$("#go-manual").onclick=()=>{state.portfolioId=null;if(!state.photo&&state.user?.avatar_url)state.photo=state.user.avatar_url;state.view="manual";initProjects();render();};}
function resume(){let p=state.parsed,det=p?.suggestedProfession||DOMAIN_TO_PROF[p?.domain?.domainId]||infer([state.raw,p?.role,p?.bio,(p?.skills||[]).join(" ")].join(" "));app.innerHTML=`<main class="form-shell"><button class="back-link" id="back">← Back to studio</button><div class="form-heading"><span class="kicker">01 / YOUR MATERIAL</span><h1>Start with your<br><em>story so far.</em></h1><p>Upload your resume or paste its contents. We'll organize the details for your portfolio.</p></div><div class="form-card"><div class="tab-row"><button id="tab-upload" class="${state.tab==="upload"?"active":""}">Upload resume</button><button id="tab-paste" class="${state.tab==="paste"?"active":""}">Paste text</button></div>${state.tab==="upload"?`<label class="dropzone"><input id="resume-file" type="file" accept=".pdf,.txt,.md,.png,.jpg,.jpeg,.webp"><span class="drop-icon">↑</span><b>${state.loading?"Reading your file…":"Drop your resume into the story"}</b><small>PDF, TXT, MD, PNG, JPG or WEBP</small></label>`:`<textarea id="resume-text" class="big-textarea" rows="10" placeholder="Paste your resume text here…">${esc(state.raw)}</textarea><button class="btn-primary" id="analyze">Analyze resume ↗</button>`}${state.error?`<p class="error">${esc(state.error)}</p>`:""}${p?`<div class="review"><span class="kicker">02 / CHECK THE DETAILS</span><h2>${esc(p.name||"Your profile")}</h2><p>${esc(p.role||"")}</p><div class="skill-preview">${(p.skills||[]).slice(0,12).map(x=>`<span>${esc(x)}</span>`).join("")}</div><label>Choose your professional direction<select id="detected-profession">${opts(det)}</select></label><button class="btn-primary full" id="build">Build my portfolio ↗</button></div>`:""}</div></main>`;
$("#back").onclick=()=>{state.view="home";render();};$("#tab-upload").onclick=()=>{state.tab="upload";render();};$("#tab-paste").onclick=()=>{state.tab="paste";render();};
const fi=$("#resume-file");if(fi)fi.onchange=async e=>{let f=e.target.files[0];if(!f)return;state.loading=true;state.error="";render();try{let ext=f.name.split(".").pop().toLowerCase();if(["png","jpg","jpeg","webp"].includes(ext)){if(!window.Tesseract)throw Error("OCR library did not load. Refresh and try again.");let r=await Tesseract.recognize(f,"eng");state.raw=r.data.text;await analyze(state.raw);}else if(ext==="pdf"){let fd=new FormData();fd.append("file",f);let r=await fetch("/api/parse-resume",{method:"POST",body:fd}),j=await r.json();if(!r.ok)throw Error(j.error||"Could not parse PDF.");state.parsed=j;}else{state.raw=await f.text();await analyze(state.raw);}}catch(err){state.error=err.message;}finally{state.loading=false;render();}};
if($("#analyze"))$("#analyze").onclick=async()=>{state.raw=$("#resume-text").value;state.loading=true;state.error="";render();try{await analyze(state.raw);}catch(e){state.error=e.message;}finally{state.loading=false;render();}};
if($("#build"))$("#build").onclick=()=>{state.profession=$("#detected-profession").value;if(!state.themeLocked)state.theme="role-signature";state.data=normalize(state.parsed);state.view="portfolio";render();};}
async function analyze(text){if(!text.trim())throw Error("Please add resume text first.");let r=await fetch("/api/parse-resume",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})}),j=await r.json();if(!r.ok)throw Error(j.error||"Resume analysis failed.");state.parsed=j;}
function normalize(p={}){return {...p,skills:Array.isArray(p.skills)?p.skills:[],projects:Array.isArray(p.projects)?p.projects:[],experience:Array.isArray(p.experience)?p.experience:[],certifications:Array.isArray(p.certifications)?p.certifications:[],achievements:Array.isArray(p.achievements)?p.achievements:[],languages:Array.isArray(p.languages)?p.languages:[],strengths:Array.isArray(p.strengths)?p.strengths:[],hobbies:Array.isArray(p.hobbies)?p.hobbies:[]};}
function initProjects(){let d=data();state.projects=(d.projects.length?d.projects:[{title:"",description:"",tools:""}]).map(p=>({title:p.title||"",description:p.description||"",tools:p.tech||p.tools||""}));}
function manual(){let d=data();app.innerHTML=`<main class="form-shell wide"><button class="back-link" id="back">← Back</button><div class="form-heading"><span class="kicker">BUILD YOUR POINT OF VIEW</span><h1>Give your work<br><em>some context.</em></h1><p>Use real details. Empty fields simply won't appear in the finished portfolio.</p></div><form id="profile-form" class="form-card editor-form"><section><h2>01 / Professional identity</h2><div class="field-grid"><label>Profession<select name="profession">${opts(state.profession)}</select></label>${field("name","Full name",d.name,true)}${field("role","Professional title",d.role)}${field("email","Email",d.email)}${field("phone","Phone",d.phone)}${field("location","Location",d.location)}${field("website","Website",d.website)}${field("linkedin","LinkedIn URL",d.linkedin)}${field("github","Work / GitHub URL",d.github)}<label class="span-two">Your introduction<textarea name="bio" rows="3">${esc(d.bio)}</textarea></label><label class="span-two">Skills / areas of expertise<input name="skills" value="${esc(d.skills.join(", "))}" placeholder="Research, Figma, SQL, communication…"></label></div></section><section><div class="editor-title"><h2>02 / Featured work</h2><button type="button" id="add-project">+ Add work</button></div><div id="project-fields">${projectFields()}</div></section><section><h2>03 / The details behind the work</h2><div class="field-grid"><label>Experience<textarea name="experience" rows="5" placeholder="Role | Organization | Dates">${esc(d.experience.map(x=>[x.role,x.company,x.duration].filter(Boolean).join(" | ")).join("\n"))}</textarea></label><label>Education<textarea name="education" rows="5">${esc(d.education||"")}</textarea></label><label>Certifications<textarea name="certifications" rows="4" placeholder="One certificate per line">${esc(d.certifications.join("\n"))}</textarea></label><label>Achievements & awards<textarea name="achievements" rows="4" placeholder="One achievement or award per line">${esc(d.achievements.join("\n"))}</textarea></label><label>Key strengths<textarea name="strengths" rows="4" placeholder="One strength per line">${esc(d.strengths.join("\n"))}</textarea></label><label>Languages<input name="languages" value="${esc(d.languages.join(", "))}" placeholder="English, Hindi, Kannada…"></label><label class="span-two">Hobbies & interests<input name="hobbies" value="${esc(d.hobbies.join(", "))}" placeholder="Photography, Chess, Open Source, Reading…"></label></div></section><button class="btn-primary full">Generate my experience ↗</button></form></main>`;
$("#back").onclick=()=>{state.view="home";render();};$("#add-project").onclick=()=>{state.projects.push({title:"",description:"",tools:""});$("#project-fields").innerHTML=projectFields();};
$("#profile-form").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);state.profession=f.get("profession");if(!state.themeLocked)state.theme="role-signature";state.data={name:f.get("name"),role:f.get("role"),email:f.get("email"),phone:f.get("phone"),location:f.get("location"),website:f.get("website"),linkedin:f.get("linkedin"),github:f.get("github"),bio:f.get("bio"),skills:comma(f.get("skills")),education:f.get("education"),projects:state.projects.filter(p=>p.title.trim()).map(p=>({title:p.title,description:p.description,tech:p.tools})),experience:lines(f.get("experience")).map(x=>{let a=x.split("|").map(y=>y.trim());return {role:a[0],company:a[1]||"",duration:a[2]||"",highlights:""};}),certifications:lines(f.get("certifications")),achievements:lines(f.get("achievements")),strengths:lines(f.get("strengths")),languages:comma(f.get("languages")),hobbies:comma(f.get("hobbies"))};state.view="portfolio";render();};}
function field(n,l,v,req=false){return `<label>${esc(l)}<input name="${n}" value="${esc(v)}" ${req?"required":""}></label>`;}
function projectFields(){return state.projects.map((p,i)=>`<div class="project-edit"><input class="project-input" data-i="${i}" data-k="title" value="${esc(p.title)}" placeholder="Project / client / work title"><input class="project-input" data-i="${i}" data-k="tools" value="${esc(p.tools)}" placeholder="Tools, medium, category"><textarea class="project-input" data-i="${i}" data-k="description" rows="2" placeholder="What did you do?">${esc(p.description)}</textarea></div>`).join("");}
document.addEventListener("input",e=>{if(e.target.matches(".project-input")){let p=state.projects[+e.target.dataset.i];if(p)p[e.target.dataset.k]=e.target.value;}});
function getDomainLayout(category){
return ({
"Technology & IT":"tech",
"Business & Management":"business",
"Creative & Design":"creative",
"Education & Research":"academic",
"Finance & Administration":"finance",
"General & Professional":"general"
})[category]||"general";
}
function renderPortrait(d, extraClass=""){
return `<div class="portrait-wrap ${extraClass}">${state.photo?`<img src="${state.photo}" alt="Profile portrait">`:`<div class="portrait-placeholder"><span>${esc(d.name.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase())}</span><small>PORTRAIT</small></div>`}<label class="photo-edit no-print"><input type="file" id="photo" accept="image/*">＋ Add portrait</label></div>`;
}
function renderLinks(d){
return `<div class="hero-links">${d.email?`<a href="mailto:${esc(d.email)}">LET'S TALK ↗</a>`:""}${d.linkedin?`<a href="${url(d.linkedin)}" target="_blank" rel="noopener">LINKEDIN ↗</a>`:""}${d.github?`<a href="${url(d.github)}" target="_blank" rel="noopener">WORK / GITHUB ↗</a>`:""}${d.website?`<a href="${url(d.website)}" target="_blank" rel="noopener">WEBSITE ↗</a>`:""}</div>`;
}
function getRoleSpec(profId, category){
return window.ROLE_SPECS?.[profId]||{
  arch:"bento",bg:"grid-fine",card:"soft-bento",font:"swiss-sans",reveal:"blur-zoom",
  layout:"single",order:["skills","work","exp","edu","certs","achievements","strengths","languages","hobbies"],
  theme:"aurora",tag:category||"PORTFOLIO",cmd:"PERSONAL PORTFOLIO",viz:"pulse"
};
}
function renderDomainHeader(layout, d, p, spec){
const yr=new Date().getFullYear();
const links=renderLinks(d);
const widget=window.renderRoleWidget?window.renderRoleWidget(spec, d, p, esc):"";
const stats=`<div class="folio-stats cinematic-in d4"><div><b>${String(d.projects.length).padStart(2,"0")}</b><span>FEATURED WORK</span></div><div><b>${String(d.skills.length).padStart(2,"0")}</b><span>SKILLS & TOOLS</span></div><div><b>${String(d.experience.length).padStart(2,"0")}</b><span>EXPERIENCES</span></div><div><b>${String(d.certifications.length).padStart(2,"0")}</b><span>CREDENTIALS</span></div></div>`;
const a=spec.arch;

if(a==="ide"||a==="notebook"||a==="neural"||a==="soc-hud"){
return `<header class="tech-terminal-hero arch-box-${a} cinematic-in">
  <div class="term-bar">
    <div class="term-dots"><i></i><i></i><i></i></div>
    <span>${esc(spec.tag)} — ~/portfolio/${esc(state.profession)}</span>
    <span class="term-status">● ACTIVE</span>
  </div>
  <div class="term-body">
    <div class="term-left">
      <div class="term-cmd cinematic-in d1"><span>$</span> ${esc(spec.cmd)}</div>
      <h1 class="cinematic-in d2">${esc(d.name)}<span class="term-cursor">_</span></h1>
      <div class="hero-role cinematic-in d2">${esc(d.role||p.label)}</div>
      <p class="hero-bio cinematic-in d3">${esc(d.bio||p.bio)}</p>
      <div class="cinematic-in d4">${links}</div>
    </div>
    <div class="term-right cinematic-in d3">
      ${renderPortrait(d,"term-portrait")}
      ${widget}
    </div>
  </div>
</header>
<div class="tech-ticker cinematic-in d3"><div><span>// ${esc(spec.tag)}</span><span>✳ ${esc(p.quote)}</span><span>// ${d.skills.slice(0,6).map(esc).join(" · ")||esc(p.eyebrow)}</span><span>// ${esc(spec.tag)}</span><span>✳ ${esc(p.quote)}</span></div></div>
${stats}`;
}

if(a==="bi-dashboard"||a==="ticker"||a==="schema"||a==="ledger"){
return `<div class="finance-ticker arch-ticker-${a} cinematic-in">
  <span>${esc(spec.tag)}</span>
  <span>WORK: <b>${String(d.projects.length).padStart(2,"0")}</b></span>
  <span>SKILLS: <b>${String(d.skills.length).padStart(2,"0")}</b></span>
  <span>EXP: <b>${String(d.experience.length).padStart(2,"0")}</b></span>
  <span>CERTS: <b>${String(d.certifications.length).padStart(2,"0")}</b></span>
</div>
<header class="finance-masthead arch-mast-${a} cinematic-in d1">
  <div class="fin-left">
    <div class="fin-kicker">${esc(p.symbol)} ${esc(spec.cmd)} // ${yr}</div>
    <h1 class="cinematic-in d2">${esc(d.name)}</h1>
    <div class="fin-role cinematic-in d2">${esc(d.role||p.label)}</div>
    <p class="fin-bio cinematic-in d3">${esc(d.bio||p.bio)}</p>
    <div class="cinematic-in d4">${links}</div>
  </div>
  <div class="fin-right cinematic-in d3">
    ${renderPortrait(d,"fin-portrait")}
    ${widget}
  </div>
</header>`;
}

if(a==="figma"||a==="poster"||a==="lookbook"||a==="floorplan"||a==="keyframe"||a==="viewfinder"||a==="storyboard"||a==="nle-timeline"){
return `<header class="creative-spread arch-spread-${a} cinematic-in">
  <div class="spread-meta cinematic-in d1">
    <span>${esc(spec.tag)} // ${yr}</span>
    <span>${esc(spec.cmd)}</span>
    <span>${esc(p.symbol)} ${esc(p.eyebrow)}</span>
  </div>
  <div class="spread-grid">
    <div class="spread-copy">
      <div class="spread-kicker cinematic-in d1">${esc(d.role||p.label)}</div>
      <h1 class="cinematic-in d2">${esc(d.name)}<i>.</i></h1>
      <p class="spread-bio cinematic-in d3">${esc(d.bio||p.bio)}</p>
      <div class="cinematic-in d4">${links}</div>
      <div class="cinematic-in d4" style="margin-top:24px">${widget}</div>
    </div>
    <div class="spread-visual cinematic-in d2">
      ${renderPortrait(d,"gallery-frame")}
      <div class="gallery-stamp">${esc(p.symbol)} ${esc(spec.tag)}</div>
    </div>
  </div>
</header>
<div class="studio-marquee cinematic-in d3"><div>${esc(p.work.toUpperCase())} ✦ ${esc(spec.tag)} ✦ ${esc(p.quote)} ✦ ${esc(p.work.toUpperCase())} ✦ ${esc(spec.tag)} ✦ </div></div>`;
}

if(a==="exec-matrix"||a==="growth-funnel"||a==="pipeline"||a==="sprint"||a==="pitch"||a==="bridge"){
return `<header class="exec-hero arch-exec-${a} cinematic-in">
  <div class="exec-primary">
    <div class="hero-topline cinematic-in d1"><span>${esc(spec.tag)} / ${yr}</span><span>${esc(spec.cmd)}</span></div>
    <h1 class="cinematic-in d2">${esc(d.name)}<i>.</i></h1>
    <div class="hero-role cinematic-in d2">${esc(d.role||p.label)}</div>
    <p class="hero-bio cinematic-in d3">${esc(d.bio||p.bio)}</p>
    <div class="cinematic-in d4">${links}</div>
  </div>
  <div class="exec-scorecard cinematic-in d2">
    ${renderPortrait(d,"exec-portrait")}
    ${widget}
    <div class="exec-kpis">
      <div><b>${String(d.projects.length).padStart(2,"0")}</b><span>WORK</span></div>
      <div><b>${String(d.skills.length).padStart(2,"0")}</b><span>SKILLS</span></div>
      <div><b>${String(d.experience.length).padStart(2,"0")}</b><span>ROLES</span></div>
      <div><b>${String(d.certifications.length).padStart(2,"0")}</b><span>CERTS</span></div>
    </div>
  </div>
</header>`;
}

if(a==="monograph"||a==="docs"||a==="broadsheet"||a==="lesson"){
return `<header class="academic-sheet-hero arch-acad-${a} cinematic-in">
  <div class="acad-rule"><span>${esc(spec.tag)} // ${esc(spec.cmd)}</span><span>${yr} EDITION</span></div>
  <div class="acad-center">
    ${renderPortrait(d,"acad-medallion")}
    <div class="acad-eyebrow cinematic-in d1">${esc(p.symbol)} ${esc(p.eyebrow)}</div>
    <h1 class="cinematic-in d2">${esc(d.name)}</h1>
    <div class="acad-role cinematic-in d2">${esc(d.role||p.label)}</div>
    <div class="cinematic-in d3">${links}</div>
  </div>
  <div class="acad-abstract cinematic-in d4">
    <small>EXECUTIVE BIOGRAPHY &amp; OVERVIEW</small>
    <p>${esc(d.bio||p.bio)}</p>
    ${widget}
  </div>
</header>
${stats}`;
}

return `<header class="bento-hero arch-bento-${a} cinematic-in">
  <div class="bento-aura"></div>
  <div class="bento-top cinematic-in d1">
    <span class="status-pill"><i></i> ${esc(spec.tag)}</span>
    <span class="bento-year">${esc(spec.cmd)} / ${yr}</span>
  </div>
  <div class="bento-main">
    <div class="bento-copy">
      <h1 class="cinematic-in d2">${esc(d.name)}<i>.</i></h1>
      <div class="bento-role cinematic-in d2">${esc(d.role||p.label)}</div>
      <p class="bento-bio cinematic-in d3">${esc(d.bio||p.bio)}</p>
      <div class="cinematic-in d4">${links}</div>
    </div>
    <div class="bento-side cinematic-in d2">
      ${renderPortrait(d,"bento-portrait")}
      ${widget}
    </div>
  </div>
</header>
${stats}`;
}
function parseCert(raw){
const s=String(raw||"").trim();
const m=s.match(/^(.*?)(?:\s*[–—-]\s*(?:by\s+|\[)?([^\]\n]+)\]?)$/i);
if(m&&m[1].trim().length>4)return {title:m[1].trim(),issuer:m[2].trim().replace(/^\[|\]$/g,"")};
return {title:s,issuer:""};
}
function renderDomainContact(layout, d, contact){
const chips=contact.map(x=>`<span>${esc(x)}</span>`).join("");
const cta=d.email?`<div class="contact-cta-row"><a href="mailto:${esc(d.email)}">START A CONVERSATION ↗</a><button type="button" class="copy-email-btn" data-email="${esc(d.email)}">Copy Email</button></div>`:"";
if(layout==="tech"){
return `<section id="sec-contact" class="folio-contact contact-tech reveal"><div class="term-cmd"><span>$</span> ssh connect@${esc((d.email||"portfolio").split("@").pop())}</div><h2>Ready to ship<br><em>together?</em></h2><p>Open for engineering roles, architecture reviews, and impactful builds.</p><div>${chips}</div>${cta}</section>`;
}
if(layout==="creative"){
return `<section id="sec-contact" class="folio-contact contact-creative reveal"><div class="section-label">INQUIRIES &amp; COMMISSIONS</div><h2>Let's make something<br><em>unforgettable.</em></h2><p>Available for select collaborations, creative direction, and studio projects.</p><div>${chips}</div>${cta}</section>`;
}
if(layout==="academic"){
return `<section id="sec-contact" class="folio-contact contact-academic reveal"><div class="section-label">ACADEMIC CORRESPONDENCE</div><h2>Collaborations &amp;<br><em>Research Inquiries</em></h2><p>Open to teaching engagements, peer collaborations, and scholarly dialogue.</p><div>${chips}</div>${cta}</section>`;
}
if(layout==="finance"){
return `<section id="sec-contact" class="folio-contact contact-finance reveal"><div class="section-label">DIRECT CORRESPONDENCE</div><h2>Advisory &amp;<br><em>Executive Contact</em></h2><p>Connect regarding financial strategy, audit, or operational leadership.</p><div>${chips}</div>${cta}</section>`;
}
return `<section id="sec-contact" class="folio-contact reveal"><div class="section-label">THE NEXT CHAPTER</div><h2>Have something<br><em>in mind?</em></h2><p>Let's make a meaningful connection.</p><div>${chips}</div>${cta}</section>`;
}
function portfolio(){let d=data(),p=PROF[state.profession]||PROF["general-professional"],layout=getDomainLayout(p.category),spec=getRoleSpec(state.profession,p.category),t=(state.theme==="role-signature"&&spec.colors)?spec.colors:(THEMES[state.theme]?.bg?THEMES[state.theme]:spec.colors||THEMES.aurora),fonts=spec.fonts||{head:"'DM Sans',sans-serif",body:"'DM Sans',sans-serif",mono:"'DM Mono',monospace"},creative=spec.layout==="creative-masonry"||layout==="creative",tech=layout==="tech";let contact=[d.email,d.phone,d.location].filter(Boolean);const box=x=>`<div class="folio-card">${x}</div>`;
let skills=d.skills.length?`<div class="skill-cloud">${d.skills.map(s=>`<span>${esc(s)}</span>`).join("")}</div>`:"";
let work=d.projects.length?`<div class="work-grid ${creative?"creative-grid":""}">${d.projects.map((x,i)=>{
const tags=String(x.tech||x.tools||"").split(/[,|·]+/).map(z=>z.trim()).filter(Boolean);
const tagHtml=tags.length?`<div class="work-tags">${tags.map(tg=>`<em>${esc(tg)}</em>`).join("")}</div>`:"";
const linkHtml=x.link?`<a class="work-ext" href="${url(x.link)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Live / Source ↗</a>`:"";
return `<div class="folio-card project-card" data-proj-idx="${i}" data-title="${esc(x.title||"Untitled work")}" data-desc="${esc(x.description||"")}" data-tags="${esc(tags.join(","))}" data-link="${esc(x.link||"")}" data-symbol="${esc(p.symbol)}" tabindex="0" role="button">
<div class="work-top-row"><div class="work-index">${esc(spec.tag)} / ${String(i+1).padStart(2,"0")}</div><span class="inspect-hint">Inspect ↗</span></div>
<div class="work-symbol">${esc(p.symbol)}</div>
<h3>${esc(x.title||"Untitled work")}</h3>
<p>${esc(x.description||"")}</p>
${tagHtml}
${linkHtml}
</div>`;
}).join("")}</div>`:"";
let exp=d.experience.length?`<div class="timeline">${d.experience.map((x,i)=>`<div class="timeline-item"><i></i><div><small class="tl-step">${tech?`commit #${String(i+1).padStart(2,"0")}`:`0${i+1}`}</small><h3>${esc(x.role||"Experience")}</h3><span>${esc([x.company,x.duration].filter(Boolean).join(" / "))}</span>${x.highlights?`<p>${esc(x.highlights)}</p>`:""}</div></div>`).join("")}</div>`:"";
let education=d.education?box(`<div class="work-index">LEARNING & QUALIFICATIONS</div><p class="education-copy">${esc(d.education)}</p>`):"";
let certsHtml=d.certifications.length?`<div class="certs-grid">${d.certifications.map((x,i)=>{const c=parseCert(x);return box(`<small>CERTIFICATE / ${String(i+1).padStart(2,"0")}</small><b>${esc(c.title)}</b>${c.issuer?`<span class="cert-issuer">Issued by ${esc(c.issuer)}</span>`:""}`);}).join("")}</div>`:"";
let achievementsHtml=d.achievements.length?`<div class="achievements-grid">${d.achievements.map((x,i)=>box(`<small>ACHIEVEMENT / ${String(i+1).padStart(2,"0")}</small><b>${esc(x)}</b>`)).join("")}</div>`:"";
let strengthsHtml=d.strengths.length?`<div class="strengths-grid">${d.strengths.map(x=>box(`<small>STRENGTH</small><b>${esc(x)}</b>`)).join("")}</div>`:"";
let languagesHtml=d.languages.length?`<div class="pill-row">${d.languages.map(x=>`<span class="folio-pill"><strong>LANG</strong> ${esc(x)}</span>`).join("")}</div>`:"";
let hobbiesHtml=d.hobbies.length?`<div class="pill-row">${d.hobbies.map(x=>`<span class="folio-pill hobby-pill">✦ ${esc(x)}</span>`).join("")}</div>`:"";
const secMap={
  skills:skills?`<section id="sec-skills" class="folio-section reveal"><div class="section-label">WHAT I BRING</div><div class="section-heading"><h2>${esc(p.skills)}</h2><p>Capabilities, tools and ideas I bring into the work.</p></div>${skills}</section>`:"",
  work:work?`<section id="sec-work" class="folio-section reveal"><div class="section-label">${esc(spec.tag)}</div><div class="section-heading"><h2>${esc(p.work)}<i>.</i></h2><p>Click any project card to inspect details and tools.</p></div>${work}</section>`:"",
  exp:exp?`<section id="sec-exp" class="folio-section reveal"><div class="section-label">THE JOURNEY</div><div class="section-heading"><h2>Experience<span>.</span></h2><p>The roles and experiences that have shaped my practice.</p></div>${exp}</section>`:"",
  edu:education?`<section id="sec-edu" class="folio-section reveal"><div class="section-label">THE FOUNDATION</div><div class="section-heading"><h2>Education<span>.</span></h2></div>${education}</section>`:"",
  certs:certsHtml?`<section id="sec-certs" class="folio-section reveal"><div class="section-label">CREDENTIALS</div><div class="section-heading"><h2>Certifications<span>.</span></h2><p>Verified courses, licenses, and technical credentials.</p></div>${certsHtml}</section>`:"",
  achievements:achievementsHtml?`<section id="sec-achievements" class="folio-section reveal"><div class="section-label">RECOGNITION</div><div class="section-heading"><h2>Achievements & Awards<span>.</span></h2><p>Milestones, honors, and standout accomplishments.</p></div>${achievementsHtml}</section>`:"",
  strengths:strengthsHtml?`<section id="sec-strengths" class="folio-section reveal"><div class="section-label">CORE STRENGTHS</div><div class="section-heading"><h2>Strengths<span>.</span></h2></div>${strengthsHtml}</section>`:"",
  languages:languagesHtml?`<section id="sec-languages" class="folio-section reveal"><div class="section-label">COMMUNICATION</div><div class="section-heading"><h2>Languages<span>.</span></h2></div>${languagesHtml}</section>`:"",
  hobbies:hobbiesHtml?`<section id="sec-hobbies" class="folio-section reveal"><div class="section-label">OUTSIDE WORK</div><div class="section-heading"><h2>Hobbies & Interests<span>.</span></h2></div>${hobbiesHtml}</section>`:""
};
const ordered=spec.order.map(k=>secMap[k]||"").join("");
let bodySections="";
if(spec.layout==="business-split"){
  const mainKeys=new Set(["work","exp","achievements"]);
  const mainHtml=spec.order.filter(k=>mainKeys.has(k)).map(k=>secMap[k]||"").join("");
  const sideHtml=spec.order.filter(k=>!mainKeys.has(k)).map(k=>secMap[k]||"").join("");
  bodySections=`<div class="business-split"><div class="business-main">${mainHtml}</div><aside class="business-side">${sideHtml}</aside></div>`;
}else if(spec.layout==="finance-grid"){
  const leftKeys=new Set(["exp","edu","certs"]);
  const leftHtml=spec.order.filter(k=>leftKeys.has(k)).map(k=>secMap[k]||"").join("");
  const rightHtml=spec.order.filter(k=>!leftKeys.has(k)).map(k=>secMap[k]||"").join("");
  bodySections=`<div class="finance-grid"><div class="finance-col">${leftHtml}</div><div class="finance-col">${rightHtml}</div></div>`;
}else{
  bodySections=ordered;
}
const navLinks=[
  skills?['#sec-skills','Skills']:'',
  work?['#sec-work','Work']:'',
  exp?['#sec-exp','Experience']:'',
  education?['#sec-edu','Education']:'',
  certsHtml?['#sec-certs','Certificates']:'',
  achievementsHtml?['#sec-achievements','Awards']:'',
  ['#sec-contact','Contact']
].filter(Boolean);
const subnav=`<nav class="folio-subnav"><span class="subnav-brand">${esc(p.symbol)} ${esc(d.name)}</span><div class="subnav-links">${navLinks.map(x=>`<a href="${x[0]}">${x[1]}</a>`).join("")}</div></nav>`;
const activeReveal=state.revealAnim==="role-default"?spec.reveal:state.revealAnim;
const activeMotion=state.ambientMotion==="role-default"?(spec.motion||"pulse-aura"):state.ambientMotion;
const activeHover=state.hoverEffect==="role-default"?(spec.hover||"lift-glow"):state.hoverEffect;
const activeGrade=state.colorGrade==="role-default"?(spec.grade||"crisp-daylight"):state.colorGrade;
const folioClasses=`portfolio-page layout-${layout} role-${state.profession} arch-${spec.arch} bg-${spec.bg} card-${spec.card} reveal-${activeReveal} motion-${activeMotion} hover-${activeHover} grade-${activeGrade} rlayout-${spec.layout} hero-flip-${spec.heroFlip?"on":"off"} work-${spec.workLayout||"grid-2"} sec-${spec.secStyle||"overline-accent"} skill-${spec.skillStyle||"pill"}`;
const selectOpts=(map,cur)=>Object.entries(map).map(([k,v])=>`<option value="${k}" ${k===cur?"selected":""}>${esc(typeof v==="string"?v:v.label)}</option>`).join("");
app.innerHTML=`<div id="folio" class="${folioClasses}" style="--folio-bg:${t.bg};--folio-panel:${t.panel};--folio-ink:${t.ink};--folio-muted:${t.muted};--folio-accent:${t.accent};--folio-line:${t.line};--folio-wash:${t.wash};--folio-grad:${t.grad};--folio-font-head:${fonts.head};--folio-font-body:${fonts.body};--folio-font-mono:${fonts.mono}">
<div class="folio-progress" id="folio-progress"></div>
<div class="folio-toolbar no-print"><a class="brand" href="#" id="folio-home-link">${BRAND_HTML}</a><div class="toolbar-actions"><label>JOB ROLE<select id="profession">${opts(state.profession)}</select></label><button id="edit">Edit Details</button><button id="save-draft" class="save-draft-btn">💾 Save Draft</button><button id="go-account" class="history-btn">My History</button><button id="publish" class="publish-btn">🚀 Publish Online</button></div></div>
<div class="folio-custombar no-print">
  <div class="custombar-badge">STUDIO CUSTOMIZER</div>
  <div class="custombar-controls">
    <label>THEME<select id="theme">${selectOpts(THEMES,state.theme)}</select></label>
    <label>ANIMATION<select id="reveal-anim">${selectOpts(REVEAL_OPTIONS,state.revealAnim)}</select></label>
    <label>MOTION<select id="ambient-motion">${selectOpts(MOTION_OPTIONS,state.ambientMotion)}</select></label>
    <label>CARD HOVER<select id="hover-effect">${selectOpts(HOVER_OPTIONS,state.hoverEffect)}</select></label>
    <label>COLOR GRADE<select id="color-grade">${selectOpts(GRADE_OPTIONS,state.colorGrade)}</select></label>
    <button type="button" id="replay-anim" class="replay-style-btn" title="Replay entrance animation">▶ Replay</button>
    <button type="button" id="reset-role-style" class="reset-style-btn" title="Restore this job role's 100% unique preset">↺ Role Preset</button>
  </div>
</div>

<div id="publish-status" class="publish-status no-print"></div>
<div class="folio-wrap">
${subnav}
${renderDomainHeader(layout, d, p, spec)}
${bodySections}
${renderDomainContact(layout, d, contact)}
<footer class="folio-footer"><span>© ${new Date().getFullYear()} ${esc(d.name)}</span><span>CRAFTED WITH PORTIFY®</span><a href="#folio">BACK TO TOP ↑</a></footer>
</div>
<div id="folio-modal" class="folio-modal" aria-hidden="true"><div class="folio-modal-card"><button type="button" class="folio-modal-close" aria-label="Close">×</button><div class="modal-kicker"></div><h3 class="modal-title"></h3><p class="modal-desc"></p><div class="modal-tags"></div><div class="modal-actions"></div></div></div>
<div id="folio-toast" class="folio-toast"></div>
</div>`;
$("#theme").onchange=e=>{state.theme=e.target.value;state.themeLocked=(state.theme!=="role-signature");portfolio();};
$("#reveal-anim").onchange=e=>{state.revealAnim=e.target.value;portfolio();};
$("#ambient-motion").onchange=e=>{state.ambientMotion=e.target.value;portfolio();};
$("#hover-effect").onchange=e=>{state.hoverEffect=e.target.value;portfolio();};
$("#color-grade").onchange=e=>{state.colorGrade=e.target.value;portfolio();};
$("#replay-anim").onclick=()=>{
  const wrap=document.querySelector(".folio-wrap");
  if(!wrap)return;
  wrap.querySelectorAll(".cinematic-in, .reveal").forEach(el=>{
    el.classList.remove("is-visible");
    el.style.animation="none";
    void el.offsetWidth;
    el.style.animation="";
  });
  setTimeout(()=>document.querySelectorAll(".reveal").forEach((el,i)=>{
    const r=el.getBoundingClientRect();
    if(r.top<window.innerHeight*0.95)el.classList.add("is-visible");
  }), 40);
};
$("#reset-role-style").onclick=()=>{state.theme="role-signature";state.themeLocked=false;state.revealAnim="role-default";state.ambientMotion="role-default";state.hoverEffect="role-default";state.colorGrade="role-default";portfolio();};
$("#profession").onchange=e=>{state.profession=e.target.value;state.theme="role-signature";state.themeLocked=false;state.revealAnim="role-default";state.ambientMotion="role-default";state.hoverEffect="role-default";state.colorGrade="role-default";portfolio();};
$("#edit").onclick=()=>{initProjects();state.view="manual";render();};
$("#folio-home-link").onclick=e=>{e.preventDefault();state.view="home";render();};
$("#go-account").onclick=()=>{state.view="account";loadDashboard();render();};
$("#save-draft").onclick=savePortfolioDraft;
$("#publish").onclick = publishPortfolio;
const photo=$("#photo");if(photo)photo.onchange=async e=>{let f=e.target.files[0];if(!f)return;try{state.photo=await resizeImageToDataUrl(f,800);portfolio();}catch(err){alert(err.message);}};
initPortfolioInteractions();
}
function initPortfolioInteractions(){
const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.add("is-visible");observer.unobserve(x.target);}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach((x,i)=>{x.style.transitionDelay=Math.min(i*0.06,0.24)+"s";observer.observe(x);});
const prog=$("#folio-progress");
const onScroll=()=>{if(!prog)return;const h=document.documentElement.scrollHeight-window.innerHeight;prog.style.transform=`scaleX(${h>0?Math.min(1,Math.max(0,window.scrollY/h)):0})`;};
window.onscroll=onScroll;onScroll();
document.querySelectorAll(".folio-card, .role-widget, .exec-scorecard").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    const r=card.getBoundingClientRect();
    const x=e.clientX-r.left, y=e.clientY-r.top;
    card.style.setProperty("--mx",x+"px");
    card.style.setProperty("--my",y+"px");
    card.style.setProperty("--rx",(((y/r.height)-0.5)*-14).toFixed(2)+"deg");
    card.style.setProperty("--ry",(((x/r.width)-0.5)*14).toFixed(2)+"deg");
  });
  card.addEventListener("mouseleave",()=>{
    card.style.setProperty("--rx","0deg");
    card.style.setProperty("--ry","0deg");
  });
});
const modal=$("#folio-modal");
if(modal){
  const close=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");};
  modal.querySelector(".folio-modal-close").onclick=close;
  modal.onclick=e=>{if(e.target===modal)close();};
  if(window._folioEscHandler)document.removeEventListener("keydown",window._folioEscHandler);
  window._folioEscHandler=e=>{if(e.key==="Escape")close();};
  document.addEventListener("keydown",window._folioEscHandler);
  document.querySelectorAll(".project-card").forEach(card=>{
    const open=()=>{
      modal.querySelector(".modal-kicker").textContent=(card.dataset.symbol||"")+" PROJECT CASE STUDY";
      modal.querySelector(".modal-title").textContent=card.dataset.title||"";
      modal.querySelector(".modal-desc").textContent=card.dataset.desc||"No additional description provided.";
      const tags=(card.dataset.tags||"").split(",").filter(Boolean);
      modal.querySelector(".modal-tags").innerHTML=tags.map(tg=>`<span>${esc(tg)}</span>`).join("");
      modal.querySelector(".modal-actions").innerHTML=card.dataset.link?`<a href="${url(card.dataset.link)}" target="_blank" rel="noopener">Open Project ↗</a>`:"";
      modal.classList.add("open");modal.setAttribute("aria-hidden","false");
    };
    card.onclick=open;
    card.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}};
  });
}
const toast=$("#folio-toast");
document.querySelectorAll(".copy-email-btn").forEach(btn=>{
  btn.onclick=()=>{
    const em=btn.dataset.email||"";
    if(!em)return;
    navigator.clipboard?.writeText(em).then(()=>{
      if(toast){toast.textContent="Copied "+em+" ✓";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200);}
    }).catch(()=>{});
  };
});
}
function url(v){let s=String(v||"").trim();if(!/^https?:\/\//i.test(s)&&! /^[a-z]+:/i.test(s))s="https://"+s;return /^https?:\/\//i.test(s)?esc(s):"#";}
function buildPortfolioHTML() {

    const original = $("#folio");

if (!original) {
    throw new Error("Portfolio content not found.");
}

    let node = original.cloneNode(true);

    node.querySelectorAll(".no-print").forEach(x => x.remove());

    let css = [...document.styleSheets].map(s => {
        try {
            return [...s.cssRules].map(r => r.cssText).join("\n");
        } catch(e) {
            return "";
        }
    }).join("\n");

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">

<title>${esc(data().name)} — Portfolio</title>

<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">

<style>
${css}
</style>

</head>

<body>

${node.outerHTML}

<script>
(function(){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    });
  }, {threshold: 0.08});
  document.querySelectorAll(".reveal").forEach(function(el, i){
    el.style.transitionDelay = Math.min(i * 0.06, 0.24) + "s";
    obs.observe(el);
  });
  var prog = document.getElementById("folio-progress");
  function onScroll(){
    if(!prog) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = "scaleX(" + (h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0) + ")";
  }
  window.addEventListener("scroll", onScroll, {passive: true});
  onScroll();
  document.querySelectorAll(".folio-card, .role-widget, .exec-scorecard").forEach(function(card){
    card.addEventListener("mousemove", function(e){
      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px");
      card.style.setProperty("--my", y + "px");
      card.style.setProperty("--rx", (((y / r.height) - 0.5) * -14).toFixed(2) + "deg");
      card.style.setProperty("--ry", (((x / r.width) - 0.5) * 14).toFixed(2) + "deg");
    });
    card.addEventListener("mouseleave", function(){
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
  var modal = document.getElementById("folio-modal");
  if(modal){
    var close = function(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
    modal.querySelector(".folio-modal-close").onclick = close;
    modal.onclick = function(e){ if(e.target === modal) close(); };
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") close(); });
    document.querySelectorAll(".project-card").forEach(function(card){
      card.onclick = function(){
        modal.querySelector(".modal-kicker").textContent = (card.dataset.symbol || "") + " PROJECT CASE STUDY";
        modal.querySelector(".modal-title").textContent = card.dataset.title || "";
        modal.querySelector(".modal-desc").textContent = card.dataset.desc || "No additional description provided.";
        var tags = (card.dataset.tags || "").split(",").filter(Boolean);
        var tagsEl = modal.querySelector(".modal-tags");
        tagsEl.innerHTML = "";
        tags.forEach(function(t){ var s = document.createElement("span"); s.textContent = t; tagsEl.appendChild(s); });
        var actEl = modal.querySelector(".modal-actions");
        actEl.innerHTML = "";
        if(card.dataset.link && /^https?:\/\//i.test(card.dataset.link)){
          var a = document.createElement("a"); a.href = card.dataset.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open Project ↗"; actEl.appendChild(a);
        }
        modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      };
    });
  }
  var toast = document.getElementById("folio-toast");
  document.querySelectorAll(".copy-email-btn").forEach(function(btn){
    btn.onclick = function(){
      var em = btn.dataset.email || "";
      if(!em || !navigator.clipboard) return;
      navigator.clipboard.writeText(em).then(function(){
        if(toast){ toast.textContent = "Copied " + em + " ✓"; toast.classList.add("show"); setTimeout(function(){ toast.classList.remove("show"); }, 2200); }
      });
    };
  });
})();
</script>
</body>
</html>`;
}


function exportPortfolio() {

    let html = buildPortfolioHTML();

    let a = document.createElement("a");

    let u = URL.createObjectURL(
        new Blob([html], { type: "text/html" })
    );

    a.href = u;
    a.download = "my-portify-portfolio.html";

    a.click();

    setTimeout(() => URL.revokeObjectURL(u), 1000);
}
async function savePortfolioDraft() {
    const button = $("#save-draft");
    const status = $("#publish-status");
    button.disabled = true;
    button.textContent = "Saving...";
    try {
        const html = buildPortfolioHTML();
        const r = await fetch("/api/account/save-draft", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                portfolioId: state.portfolioId,
                name: data().name,
                profession: state.profession,
                theme: state.theme,
                customOptions: {
                    revealAnim: state.revealAnim,
                    ambientMotion: state.ambientMotion,
                    hoverEffect: state.hoverEffect,
                    colorGrade: state.colorGrade
                },
                profileData: {...data(), photo: state.photo || ""},
                html: html
            })
        });
        if (r.status === 401) { state.user = null; state.view = "auth"; render(); return; }
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || "Could not save draft.");
        state.portfolioId = j.portfolioId;
        status.innerHTML = `<div class="publish-success"><h3>💾 Saved to your private account!</h3><p>You can reopen or publish this portfolio anytime from <strong>My History</strong>.</p></div>`;
    } catch (err) {
        status.textContent = err.message;
    } finally {
        button.disabled = false;
        button.textContent = "💾 Save Draft";
    }
}
async function publishPortfolio() {

    const button = $("#publish");
    const status = $("#publish-status");

    button.disabled = true;
    button.textContent = "Publishing...";

    status.textContent = "Preparing your portfolio...";

    try {

        const html = buildPortfolioHTML();

        const response = await fetch("/api/publish", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                portfolioId: state.portfolioId,
                name: data().name,
                profession: state.profession,
                theme: state.theme,
                customOptions: {
                    revealAnim: state.revealAnim,
                    ambientMotion: state.ambientMotion,
                    hoverEffect: state.hoverEffect,
                    colorGrade: state.colorGrade
                },
                profileData: {...data(), photo: state.photo || ""},
                html: html
            })

        });

        if (response.status === 401) {
            state.user = null;
            state.view = "auth";
            render();
            return;
        }
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Publishing failed.");
        }
        if (result.portfolioId) state.portfolioId = result.portfolioId;

        status.innerHTML = `
            <div class="publish-success">
                <h3>🎉 Your portfolio is published!</h3>

                <p>Your professional portfolio is ready to share.</p>

                <input
                    id="published-url"
                    value="${esc(result.url)}"
                    readonly
                >

                <button id="copy-published-link">
                    Copy Portfolio Link ↗
                </button>

                <a
                    href="${esc(result.url)}"
                    target="_blank"
                    rel="noopener"
                >
                    View Published Portfolio
                </a>
            </div>
        `;

        $("#copy-published-link").onclick = async () => {

            try {
                await navigator.clipboard.writeText(result.url);
                $("#copy-published-link").textContent = "Copied ✓";
            } catch(e) {
                const input = $("#published-url");
                input.select();
                document.execCommand("copy");
                $("#copy-published-link").textContent = "Copied ✓";
            }

        };

    } catch(error) {

        status.textContent = error.message;

    } finally {

        button.disabled = false;
        button.textContent = "🚀 Publish Online";

    }
}
bootstrapAuth();
