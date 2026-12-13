// Add or edit work here. The id also forms the permanent link to the project.
const projects = [
 {id:"wasel", name:"Wasel AI", featured:true, kind:"Apps", subtitle:"Field service software for teams in Qatar", tools:["Base44","Booking flows","Lighthouse"],art:"wasel",
  links:[["Visit Wasel AI","https://wasel-flow-biz.base44.app/"],["Lighthouse report","#proof/audit"]],
  story:[
   "A service request can start as a message, turn into a visit and finish as an invoice. When each step sits in a different inbox, someone at the office has to piece the story back together. I built Wasel AI around that person.",
   "The booking form gives customers an estimate, a reference number and a response deadline. Staff can track quotes, approvals and technician visits in the same workflow. Finance verifies bank transfers and cheques before they affect balances.",
   "I also built the public site and fixed a rendering error caused by a social sharing tag. In a Google Lighthouse audit the homepage scored 95 for Performance, 97 for Accessibility and 100 for both Best Practices and SEO."
  ]},
 {id:"metro", name:"MetroAI", featured:true, kind:"Apps", subtitle:"Bilingual journey planning for Doha Metro and Lusail Tram",tools:["React","TypeScript","MapLibre","Playwright"],art:"metro",
  links:[["Source code","https://github.com/ghostcloud2/MetroAI"],["Test results","https://github.com/ghostcloud2/MetroAI/blob/main/docs/TESTING.md"]],
  story:["Someone standing at a station kiosk needs to know where to change trains and what to do once they leave the screen. I built an independent journey planner with interactive maps, station details and a QR code that opens a planned route on a phone.",
   "The interface works in English and Arabic. I tested the right-to-left layout, touch interaction and offline recovery. The project passed 47 Vitest tests and 10 Playwright tests. An automated axe scan of the kiosk landing screen found no WCAG A or AA violations.",
   "MetroAI is an independent prototype, unaffiliated with Qatar Rail. It shows when live departure data is unavailable."]},
 {id:"careers",name:"Wasel Careers AI",featured:true,kind:"Apps",subtitle:"Bilingual job search for Qatar and the GCC",tools:["Base44","CV matching","English and Arabic"],art:"careers",
  links:[["Visit homepage","https://wasel-career-path.base44.app/"],["Job search screen","assets/careers.webp"],["Vacancy cards","assets/jobs.webp"]],
  story:["I built Wasel Careers AI for job seekers in Qatar and the wider GCC. It brings vacancies from employer career pages and approved feeds into one place, with an interface in English and Arabic.",
   "I designed the matching system to check each vacancy, score it against a candidate’s CV and link directly to the employer’s application page. Signed-in users have a dashboard for reviewing matches, saving jobs and tracking applications. A career assistant helps them prepare for interviews."]},
 {id:"echo", name:"ECHO SHIFT",featured:true, kind:"Games",subtitle:"A puzzle game where your last three moves matter",tools:["React","Grid engine","Web Audio","Base44"],art:"echo",links:[["Play ECHO SHIFT","https://ludicrous-echo-shift-play.base44.app/"]],
  story:["You step on a switch. Three beats later your echo steps on it too. To open a door you need both switches held at once, so the solution might be to take a step backwards or wait.",
   "I built a custom grid engine, 15 hand-designed story chambers, Endless mode and Time Attack. Hints preview the next moves and show where the echo will land. A solver checks that every generated chamber has a reachable exit and crystals.",
   "Play with the arrow keys or WASD and use Space to swap positions. On mobile, use the touch controls. Audio is synthesised in the browser and progress stays on your device."]},
 {id:"gulf",name:"GulfFlow AI",featured:true,kind:"Apps",subtitle:"Configurable workspaces for GCC businesses",tools:["Next.js","PostgreSQL","Supabase","Vercel","Base44"],art:"gulf",
  links:[["Base44 app","https://gulf-flow-os.base44.app/"],["Vercel build","https://gulf-flow.vercel.app/"],["Source code","https://github.com/ghostcloud2/Gulf-Flow-"]],
  story:["A service company and a clinic have very different ideas about what a customer record should contain. GulfFlow lets each business choose its own modules, teams, fields, knowledge and AI agents.",
   "I built the Base44 app and a separate Next.js and TypeScript implementation on Vercel. The latter uses Supabase authentication and PostgreSQL row-level security to separate company records. I documented its database migrations and setup.",
   "The latest approvals, scheduled tasks and background worker are in the unpublished development build."]},
 {id:"nemesis",name:"NEMESIS",featured:true,kind:"Games",subtitle:"A survival puzzle with an adaptive AI opponent",tools:["Browser game","Procedural levels","Base44"],art:"nemesis",links:[["Play NEMESIS","https://nemesis-maze-core.base44.app/"]],
  story:["A laboratory AI watches the routes you take and interferes as you play. Across 12 chambers, you push crates onto pressure plates, reroute power and use timing and cover to reach the exit.",
   "The final chamber puts you face to face with NEMESIS. In Endless mode, the game checks every new room for a solution before it lets you in."]},
 {id:"zenith",name:"Zenith Chess",featured:true,kind:"Games",subtitle:"Play friends online or challenge a talking chess engine",tools:["Base44","Online multiplayer","Chess engine","Voice commentary"],
  art:"zenith",links:[["Play Zenith Chess","https://airborne-zenith-chess-flow.base44.app/"]],
  story:["I built Zenith Chess so you can open a board and make your first move without creating an account. Knightmare, the computer opponent, talks as it plays. Its five levels range from Casual to Boss.",
   "Friends can join a room with a code, set a clock and play for free or put points on the line. I added hints during play and a move-by-move review so players can go back and see where a game turned."]},
 {id:"paa",name:"Paa Tech Kenya",kind:"Websites",subtitle:"An interactive landing page for a Kenyan startup",tools:["React","Tailwind CSS","GSAP"],links:[["Visit website","https://paa-tech-kenya-showcase.lovable.app/"]],story:["I turned a Lovable prototype into a responsive React landing page and added GSAP animation to introduce the startup and its services."]},
 {id:"talent",name:"TalentAxis",kind:"Apps",subtitle:"Recruitment tools and CV uploads",tools:["React","TypeScript","PostgreSQL"],links:[["Open TalentAxis","https://talentaxis-recruitment.bolt.host/"]],story:["I split large AI-generated files into reusable components, mapped job and candidate data into the interface and used row-level security to restrict access to CV uploads."]},
 {id:"kazi",name:"KaziLens AI",kind:"Apps",subtitle:"Voice coaching for job seekers",tools:["Gemini","TypeScript","React"],links:[["View in AI Studio","https://ai.studio/apps/drive/1qOfGp9SIIXmansG_BECWpvTmMLsR1xF8?fullscreenApplet=true"],["Source code","https://github.com/ghostcloud2/Kazi-Lens-AI"]],story:["I integrated Gemini voice coaching into a job search experience. When the API reaches a rate limit the app spaces out retries, so users can continue without repeatedly submitting a request."]},
 {id:"follycle",name:"Follycle",kind:"Apps",subtitle:"A directory of 120+ clinics across 40+ countries",tools:["React","REST APIs","Tailwind CSS"],links:[["Explore the directory","https://hair-transplant-mark-pkrq.bolt.host/"]],story:["I standardised inconsistent API responses so users could search and filter listings for more than 120 clinics across over 40 countries."]},
 {id:"famcare",name:"FamCare",kind:"Apps",subtitle:"A mobile-first care marketplace",tools:["React","Supabase","PostgreSQL"],links:[["Open FamCare","https://farmhealthcare.bolt.host/"]],story:["I designed a five-table database for caregiver profiles, jobs and reviews, then connected it to a mobile-first React interface."]},
 {id:"resume",name:"Canadian Resume Builder",kind:"Apps",subtitle:"A CV editor with PDF and DOCX export",tools:["React","jsPDF","html2canvas"],links:[["Open the editor","https://canadian-cv-builder-lbcb.bolt.host/"]],story:["I built a single-page editor with downloadable PDF and DOCX files. I used jsPDF and html2canvas to preserve the page layout when exporting to PDF."]},
 {id:"foodshare",name:"FoodShare",kind:"Apps",subtitle:"Real-time donation tracking",tools:["React","Node.js","PostgreSQL","Firebase"],links:[["Visit FoodShare","https://foodshare-connect-community.lovable.app/"]],story:["I built a platform for sharing resources, with Firebase Authentication and real-time status updates so donors can follow a donation as it changes hands."]},
 {id:"selfcare",name:"Selfcare Headquarters",kind:"Websites",subtitle:"Client website and Mailchimp integration",tools:["HTML","CSS","JavaScript","SEO"],links:[["Discuss a similar site","mailto:robinsonkip4@gmail.com?subject=Website%20enquiry"]],story:["From August to December 2023 I worked remotely on Selfcare Headquarters’ website. I designed responsive pages, handled on-page SEO, maintained the backend and resolved issues with Mailchimp."]}
];
// Journal entries are original portfolio copy, stored locally and served without a CMS.
const journal = [
 {id:'doha',title:'The photo I kept from the museum',category:'Life in Doha',art:'museum',minutes:1,
 paragraphs:[
 "My favourite part of this photo of the National Museum of Qatar is the little triangle of blue sky in the corner.",
 "Cover it with your thumb. Suddenly there’s no way to tell where the building ends. The whole frame is angles, sun and shadow.",
 "When I’m working on a website, I’ll spend ages deciding what belongs in an empty space. Another photo? A line of copy? A button?",
 "Sometimes the answer is a bit of sky."
 ]},
 {id:'three-beats',title:'How a three-beat delay became a game',category:'Game design',art:'echo',minutes:1,project:'echo',
 paragraphs:[
 "In ECHO SHIFT, walking away from a switch can be exactly what keeps it pressed.",
 "The game records your moves. Three beats later a ghost repeats them. You can’t control it directly. If a door needs two switches pressed at the same time, you need to think about where you were three beats ago.",
 "That made the hint system an interesting design problem. An arrow can tell you where to go, but what do you draw when the best move is to stay put?",
 "I settled on a small hourglass. The hint also previews the echo’s position so you can see which switch it will hold. Once a player understands that waiting counts as a move, the whole puzzle changes."
 ]},
 {id:'wasel',title:'What happens after you click “Book”?',category:'Building software',art:'wasel',minutes:1,project:'wasel',
 paragraphs:[
 "A confirmation email can feel like the end of a booking. For the person in the office, it’s the beginning.",
 "Someone has to check the request, work out whether a visit is needed, get a quote approved and find a technician. Later someone else needs the photos, the report and proof of payment.",
 "I know that work from checking field reports in Doha. A photo on its own isn’t much help if I can’t tell which visit it belongs to.",
 "So in Wasel AI the booking creates a reference number. That same request connects the assessment, quote, visit and invoice. I like that a small detail on a form can save somebody a very long search through their messages."
 ]}
];

if(typeof module !== 'undefined') module.exports={projects,journal};
