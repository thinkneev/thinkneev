// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
navMenu.classList.toggle('active');
});
// Mobile Dropdown Toggle
function toggleDropdown(event) {
event.stopPropagation();
document.getElementById('tutorialDropdown').classList.toggle('open');
}
// Close dropdown when clicking outside
document.addEventListener('click', () => {
document.getElementById('tutorialDropdown').classList.remove('open');
});
// Single Page Application (SPA) Navigation Function
function navigateTo(pageId, subTitle = null) {
// Hide all pages
document.querySelectorAll('.page-section').forEach(section => {
section.classList.remove('active-page');
});
// Show selected page
const targetPage = document.getElementById('page-' + pageId);
if (targetPage) {
targetPage.classList.add('active-page');
}
// Update dynamic heading if a specific tutorial was clicked
if (pageId === 'tutorials' && subTitle) {
document.getElementById('tutorialHeading').textContent = 'Tutorial: ' + subTitle;
} else if (pageId === 'tutorials') {
document.getElementById('tutorialHeading').textContent = 'Free Learning Tutorials';
}
// Update active link highlight in header
document.querySelectorAll('.nav-link').forEach(link => {
link.classList.remove('active-link');
if (link.getAttribute('data-page') === pageId) {
link.classList.add('active-link');
}
});
// Close mobile nav & dropdown after click
navMenu.classList.remove('active');
document.getElementById('tutorialDropdown').classList.remove('open');
// Smooth scroll to top
window.scrollTo({ top: 0, behavior: 'smooth' });
}
// Modal Controls (Buy Now & Pay Fee)
function openModal(title) {
document.getElementById('modalTitle').textContent = title;
document.getElementById('actionModal').classList.add('open');
}
function closeModal() {
document.getElementById('actionModal').classList.remove('open');
}
// Form Handlers
function handleContactSubmit(e) {
e.preventDefault();
alert('Thank you for contacting ThinkNeev! Our child development counselor will call you shortly.');
e.target.reset();
}
function handlePaymentSubmit(e) {
e.preventDefault();
alert('Redirecting to secure payment gateway...');
closeModal();
}

// Chat Box Window Open/Close karne ka function
  // 1. Apne Sawal aur Jawab yahan likhein
// Chat Box Open/Close Function
function toggleChat() {
  const chatContainer = document.getElementById("chatContainer");
  chatContainer.classList.toggle("open");
}

// ThinkNeev ke Sawal aur Jawab
const faqData = [
  // --- 1. Greetings & Basic Intro (1-10) ---
  {
    question: "Hi / Hello 👋",
    answer: "Namaste! ThinkNeev mein aapka swagat hai. 😊 Main aapki kya madad kar sakta hoon? Neeche kisi bhi sawal par click karein!"
  },
  {
    question: "ThinkNeev kya hai?",
    answer: "ThinkNeev ek child development platform hai jahan 3 se 14 saal ke bacchon ki cognitive, logical aur emotional skills ko majboot banaya jaata hai."
  },
  {
    question: "Aapka purpose kya hai?",
    answer: "Humara purpose har bacche ke andar bachpan se hi majboot cognitive, logical aur emotional 'Neev' (foundation) rakhna hai—taaki woh sirf ratta maarne ke bajay khud sochna aur samajhna seekhein."
  },
  {
    question: "ThinkNeev ka naam 'Neev' hi kyun rakha gaya?",
    answer: "Kyunki jaise ek majboot imarat ke liye gehri neev zaroori hoti hai, waise hi bacche ke bright future ke liye bachpan mein sahi soch aur confidence ki neev rakhna sabse zaroori hai."
  },
  {
    question: "Aap baaki online classes se alag kaise hain?",
    answer: "Bheed bhari classes ke bajay hum 1:8 ke chote batch mein har bacche ke emotional aur cognitive growth par personal dhyaan dete hain, bina kisi exam pressure ke."
  },
  {
    question: "Kaun-kaun se courses hain?",
    answer: "Humare paas 3-14 saal ke bacchon ke liye Little Explorers (Ages 3-6), Young Thinkers Lab (Ages 7-10), aur Future Leaders (Ages 11-14) programs hain."
  },
  {
    question: "Mere bacche ke liye kaunsa course sahi hai?",
    answer: "3-6 saal ke liye 'Little Explorers', 7-10 saal ke liye 'Young Thinkers Lab', aur 11-14 saal ke liye 'Future Leaders' best hai."
  },
  {
    question: "2027 Batch ke admissions shuru ho gaye hain?",
    answer: "Ji haan, 2027 batch ke liye admissions open hain! Aaj hi free counseling session book karein."
  },
  {
    question: "Counselor se baat kaise karein?",
    answer: "Aap hume seedha +91 98084 12203 par call kar sakte hain ya 'Contact Us' form submit kar sakte hain."
  },
  {
    question: "Free Demo kaise book karein?",
    answer: "Aap 'Contact Us' page par form bhar kar ya +91 98084 12203 par call karke Free Demo session book kar sakte hain."
  },

  // --- 2. Age Group & Courses Details (11-25) ---
  {
    question: "Little Explorers program (Ages 3-6) mein kya sikhate hain?",
    answer: "Isme sensory play, motor skills, phonics, pattern recognition, emotional expression aur creative arts ke zariye bacche ke dimaag ka vikaas kiya jaata hai."
  },
  {
    question: "Young Thinkers Lab (Ages 7-10) mein kya sikhate hain?",
    answer: "Isme mental math, logical puzzles, creative writing, problem-solving aur curiosity-driven science experiments karaye jaate hain."
  },
  {
    question: "Future Leaders Bootcamp (Ages 11-14) mein kya sikhate hain?",
    answer: "Isme public speaking, confidence building, financial literacy for kids, teamwork, empathy workshops aur mindfulness habits sikhayi jaati hain."
  },
  {
    question: "Mera baccha 3 saal ka hai, kya woh online samajh payega?",
    answer: "Bilkul! 3-6 saal ke bacchon ke sessions bahut hi colorful, musical aur activity-based hote hain jo unka dhyaan aasani se kheench lete hain."
  },
  {
    question: "Mera baccha 14 saal ka hai, kya uske liye yeh basic toh nahi hoga?",
    answer: "Nahi! Future Leaders Bootcamp khaas teenagers ke liye design kiya gaya hai jisme real-world leadership, communication aur money management sikhaya jaata hai."
  },
  {
    question: "Course ki duration kitni hai?",
    answer: "Little Explorers 3 mahine ka hai, jabki Young Thinkers Lab aur Future Leaders Bootcamp 6 mahine ke programs hain."
  },
  {
    question: "Kya course khatam hone ke baad next level join kar sakte hain?",
    answer: "Ji haan! Ek level poora karne ke baad bacche ko agle advanced level ke liye upgrade kiya ja sakta hai."
  },
  {
    question: "Kya free tutorials bhi available hain?",
    answer: "Ji haan! Website ke 'Tutorials' section mein jaakar aap brain puzzles, storytelling aur parenting guides free mein dekh sakte hain."
  },
  {
    question: "Tutorials mein kya-kya topics hain?",
    answer: "Tutorials mein Early Childhood Milestones, Logical Thinking & Puzzles, Creative Storytelling aur Parenting & Mindful Guidance shaamil hain."
  },
  {
    question: "Kya aap school syllabus (Maths/Science) padhate hain?",
    answer: "Hum ratta maarne wala school syllabus nahi padhate, balki bacche ki core thinking aur logic itna tez kar dete hain ki school ke subjects unhe aasan lagne lagte hain."
  },
  {
    question: "Kya isme coding ya robotics bhi hai?",
    answer: "Coding se pehle bacche mein logical thinking aur problem-solving hona zaroori hai—hum wahi foundational logic develop karte hain."
  },
  {
    question: "Kya bacchon ko public speaking sikhayi jaati hai?",
    answer: "Ji haan, khaas kar 7-14 saal ke bacchon ko bina dare apni baat rakhna, storytelling aur stage confidence sikhaya jaata hai."
  },
  {
    question: "Financial literacy for kids mein kya sikhate hain?",
    answer: "Isme bacchon ko paise ki value, saving habits, smart spending aur basic budgeting aasan kahaniyon aur games ke zariye sikhayi jaati hai."
  },
  {
    question: "Emotional intelligence kyun zaroori hai?",
    answer: "Taaki baccha apne gusse, dar aur emotions ko samajh sake, doosron ke prati empathy rakhe aur har mushkil paristhiti mein shaant rehkar faisla le sake."
  },
  {
    question: "Cognitive skills ka kya matlab hota hai?",
    answer: "Cognitive skills yaani dimaag ki woh shaktiyan jinse baccha sochta hai, yaad rakhta hai, focus karta hai aur samasyaon ka hal nikalta hai."
  },

  // --- 3. Parents' Real Concerns & Child Behavior (26-45) ---
  {
    question: "Kya isse bacchon ka screen time badhega?",
    answer: "Bilkul nahi! Humara focus 'Active Learning' par hai. Class ke baad saari activities, puzzles aur storytelling games offline (screen-free) hote hain."
  },
  {
    question: "Mera baccha bahut sharmila (shy) hai, kya woh bol payega?",
    answer: "Bilkul! 1:8 ke chote batch aur friendly mentors ki wajah se shy bacche bhi kuch hi dino mein khulkar bolne aur participate karne lagte hain."
  },
  {
    question: "Mera baccha bahut chanchal (hyperactive) hai, kya woh baith payega?",
    answer: "Bilkul! Humari classes boring lectures nahi hoti—inme games, stories aur interactive activities hoti hain jo chanchal bacchon ki energy ko sahi disha deti hain."
  },
  {
    question: "Mere bacche ka focus (concentration) bahut kam hai, kya madad milegi?",
    answer: "Ji haan! Memory games, brain teasers aur mindfulness exercises ke zariye bacchon ka attention span aur focus dheere-dheere badhaya jaata hai."
  },
  {
    question: "Kya yeh school ki padhai mein bhi madad karega?",
    answer: "Ji haan! Jab bacche ki logical thinking, focus aur samajhne ki shakti badhti hai, toh unka school performance aur grades apne aap behtar hone lagte hain."
  },
  {
    question: "Kya bacchon par padhai ya exam ka pressure hota hai?",
    answer: "Bilkul nahi! Humara focus rote memorization (ratta) aur marks ke pressure ke bajay joyful learning par hota hai."
  },
  {
    question: "Course join karne ke baad sabse pehla badlav kya dikhega?",
    answer: "Pehle kuch hafton mein hi aap dekhenge ki aapka baccha zyada sawal poochne laga hai, apni baat confidence se keh raha hai aur cheezon ko logic se samajh raha hai."
  },
  {
    question: "Kya bacchon ko homework milta hai?",
    answer: "Boring homework nahi, balki unhe ghar par karne ke liye fun brain puzzles, storytelling aur real-life activities di jaati hain."
  },
  {
    question: "Mera baccha mobile games ka aadi hai, kya yeh aadat chhootegi?",
    answer: "Jab bacchon ko creative puzzles, kahaniyon aur real-world activities mein maza aane lagta hai, toh unki mobile games ki lat apne aap kam hone lagti hai."
  },
  {
    question: "Kya bacche ki creativity aur imagination badhegi?",
    answer: "Ji haan! Open-ended questions, creative storytelling aur art-based thinking activities se bacche ki kalpana shakti (imagination) tezi se badhti hai."
  },
  {
    question: "Kya baccha har baat par zid karta hai, isme kuch sudhar hoga?",
    answer: "Emotional regulation aur mindful guidance activities ke zariye bacche apni feelings ko behtar tarike se samajhna aur samjhana seekhte hain."
  },
  {
    question: "Kya bacche ki English speaking improve hogi?",
    answer: "Interactive discussions, storytelling aur public speaking activities se bacche ki vocabulary aur English bolne ka confidence dono badhte hain."
  },
  {
    question: "Agar mera baccha sawal poochne mein darta hai toh?",
    answer: "Humare mentors har bacche ke sawal ka swagat karte hain, jisse bacche ke mann se galti hone ka dar hamesha ke liye nikal jaata hai."
  },
  {
    question: "Kya yeh gifted ya fast-learning bacchon ke liye bhi achha hai?",
    answer: "Bilkul! Unhe advanced logical puzzles aur leadership challenges diye jaate hain taaki woh bore na hon aur apni poori kshamta ka upyog karein."
  },
  {
    question: "Kya slow learners par extra dhyaan diya jaata hai?",
    answer: "Ji haan, 1:8 ka chota batch hone ke kaaran mentor har bacche ki speed ke hisaab se pyaar se samjhate hain."
  },
  {
    question: "Kya parents ko bhi session mein saath baithna hota hai?",
    answer: "3-6 saal ke chote bacchon ke liye shuruat mein parents ka saath helpful hota hai, jabki 7+ saal ke bacche khud aasani se class enjoy karte hain."
  },
  {
    question: "Kya aap parenting tips bhi dete hain?",
    answer: "Ji haan! Humare monthly reports aur free tutorials mein parents ke liye bhi actionable parenting tips aur home activities hoti hain."
  },
  {
    question: "Kya bacchon ko screen se door rakhne wali activities milti hain?",
    answer: "Bilkul! Hum printable activity sheets aur ghar ke saaman se kiye jaane wale brain games dete hain jo 100% screen-free hain."
  },
  {
    question: "Kya bacche mein leadership qualities aayengi?",
    answer: "Group activities, decision-making games aur teamwork tasks ke zariye bacche mein leadership aur zimmedari ki bhavna aati hai."
  },
  {
    question: "Kya baccha doosre bacchon ke saath ghulna-milna seekhega?",
    answer: "Ji haan! Chote group sessions mein alag-alag jagah ke bacchon ke saath baat karne se unki social skills aur empathy badhti hai."
  },

  // --- 4. Classes, Schedule & Teaching Method (46-65) ---
  {
    question: "Classes online hoti hain ya offline?",
    answer: "Humare paas interactive live online sessions aur self-paced tutorials dono available hain, jinhe aap ghar baithe join kar sakte hain."
  },
  {
    question: "Classes kis language mein hoti hain?",
    answer: "Classes aasan English aur Hindi (bilingual) mein hoti hain taaki har baccha bina kisi jhijhak ke samajh sake."
  },
  {
    question: "Batch size kitna hota hai?",
    answer: "Hum strict 1:8 mentor-to-student ratio rakhte hain taaki har bacche par personal dhyaan diya ja sake."
  },
  {
    question: "Hafte mein kitne din class hoti hai?",
    answer: "Aam taur par hafte mein 2 se 3 live interactive sessions hote hain, saath hi ghar ke liye fun activities milti hain."
  },
  {
    question: "Ek class kitni der ki hoti hai?",
    answer: "Bacchon ke attention span ko dekhte hue ek session 45 se 60 minute ka hota hai, jo poori tarah interactive rehta hai."
  },
  {
    question: "Kya weekend batches available hain?",
    answer: "Ji haan! School ke schedule ko dekhte hue humare paas Saturday aur Sunday ke special weekend batches bhi available hain."
  },
  {
    question: "Kya evening batches mil sakte hain?",
    answer: "Ji haan, school ke baad shaam ke samay (4 PM se 8 PM ke beech) alag-alag time slots available hain."
  },
  {
    question: "Agar bacche ki koi class miss ho jaye toh?",
    answer: "Fikr na karein! Missed class ke liye recorded summary aur backup practice worksheets provide ki jaati hain."
  },
  {
    question: "Kya school exams ke time break le sakte hain?",
    answer: "Ji haan, bacche ke school exams ke dauran aap counselor ko bata kar batch pause ya reschedule karwa sakte hain."
  },
  {
    question: "Kya class timing change kar sakte hain?",
    answer: "Ji haan, seat availability ke hisaab se aap ek baar bina kisi extra charge ke batch timing reschedule karwa sakte hain."
  },
  {
    question: "Teachers kaun hain aur unki qualification kya hai?",
    answer: "Humare saare courses certified child psychologists aur experienced educators dwara design aur conduct kiye jaate hain."
  },
  {
    question: "Kya har baar wahi teacher padhayenge?",
    answer: "Ji haan! Ek dedicated mentor poore course ke dauran aapke bacche ke saath rehte hain taaki unki bonding aur progress bani rahe."
  },
  {
    question: "Class join karne ke liye kya-kya chahiye?",
    answer: "Bas ek stable internet connection aur laptop, tablet ya smartphone ki zaroorat hoti hai."
  },
  {
    question: "Kya mobile phone se class attend kar sakte hain?",
    answer: "Ji haan, aap smartphone se bhi class join kar sakte hain, halanki badi screen (tablet ya laptop) par aur behtar anubhav milta hai."
  },
  {
    question: "Kya koi alag se books ya kit kharidni padegi?",
    answer: "Nahi! Saari digital worksheets, puzzles aur study material course fee mein hi shaamil hain."
  },
  {
    question: "Kya parents ko progress report milti hai?",
    answer: "Bilkul! Parents ko har mahine developmental milestone tracker aur ghar par karane wali activities ki report milti hai."
  },
  {
    question: "Kya parents teacher se feedback le sakte hain?",
    answer: "Ji haan, har mahine parent-mentor interaction hota hai jahan aap apne bacche ki growth par seedhi baat kar sakte hain."
  },
  {
    question: "Kya course ke baad certificate milta hai?",
    answer: "Ji haan, course successfully complete karne par har bacche ko ThinkNeev ka completion certificate diya jaata hai."
  },
  {
    question: "Kya bacchon ke liye competitions ya events hote hain?",
    answer: "Ji haan, samay-samay par storytelling, puzzle challenges aur showcase events hote hain jahan bacche apna talent dikhate hain."
  },
  {
    question: "Kya class recorded hoti hai?",
    answer: "Safety aur quality ke liye sessions record kiye jaate hain, aur zaroorat padne par revision summary share ki jaati hai."
  },

  // --- 5. Fees, Payment, Demo & Refund Policy (66-85) ---
  {
    question: "Course ki fees kitni hai?",
    answer: "Foundation course (Little Explorers) sirf ₹100 se shuru hota hai. Baaki programs ₹8,499 aur ₹9,999 ke hain."
  },
  {
    question: "Little Explorers ki fees sirf ₹100 kyun hai?",
    answer: "Taaki zyada se zyada parents bina kisi bade kharch ke ThinkNeev ki teaching quality aur apne bacche ke interest ko samajh sakein."
  },
  {
    question: "Young Thinkers Lab ki fees kya hai?",
    answer: "Young Thinkers Lab (6 Months program) ki kul fees ₹8,499 hai."
  },
  {
    question: "Future Leaders Bootcamp ki fees kya hai?",
    answer: "Future Leaders Bootcamp (6 Months program) ki kul fees ₹9,999 hai."
  },
  {
    question: "Kya fees ke alawa koi hidden charges hain?",
    answer: "Bilkul nahi! Website par dikhayi gayi fees final hai, koi extra ya hidden charge nahi liya jaata."
  },
  {
    question: "Fees online kaise pay karein?",
    answer: "Aap website ke upar ya footer mein diye gaye 'Pay Fee Now' button par click karke aasani se online payment kar sakte hain."
  },
  {
    question: "Payment ke kaun-kaun se options available hain?",
    answer: "Aap UPI (GPay, PhonePe, Paytm), Debit/Credit Card aur Net Banking ke zariye surakshit payment kar sakte hain."
  },
  {
    question: "Kya fees installments mein pay kar sakte hain?",
    answer: "Installment options aur payment plans ke liye aap humare admission desk (+91 98084 12203) par baat kar sakte hain."
  },
  {
    question: "Payment karne ke baad receipt milegi?",
    answer: "Ji haan, payment complete hote hi aapko turant confirmation aur fee receipt mil jaati hai."
  },
  {
    question: "Payment ke kitne din baad class shuru hogi?",
    answer: "Enrollment ke 24 se 48 ghante ke andar humare counselor aapse sampark karke aapka batch slot confirm kar dete hain."
  },
  {
    question: "Kya ek se zyada bacchon (siblings) ke liye discount hai?",
    answer: "Sibling enrollment aur special offers ki jaankari ke liye humare admission desk (+91 98084 12203) par sampark karein."
  },
  {
    question: "Kya Free Demo class sach mein free hai?",
    answer: "Ji haan! Free Counseling aur Demo session ke liye koi paisa nahi liya jaata."
  },
  {
    question: "Demo class mein kya hota hai?",
    answer: "Demo class mein mentor bacche ke saath fun puzzles aur interactive activities karte hain aur parents ko bacche ki strengths ke baare mein batate hain."
  },
  {
    question: "Kya refund policy hai?",
    answer: "Ji haan! Enrollment ke pehle 7 din (2 sessions tak) mein 100% no-questions-asked refund milta hai."
  },
  {
    question: "Refund ke liye kaise apply karein?",
    answer: "Aap +91 98084 12203 par call karke ya 'Contact Us' form ke zariye refund request daal sakte hain."
  },
  {
    question: "Refund kitne din mein wapas aata hai?",
    answer: "Approved refund 5 se 7 working days ke andar aapke original payment mode mein wapas aa jaata hai."
  },
  {
    question: "Agar 7 din baad course chhodna pade toh?",
    answer: "7 din ke baad refund applicable nahi hota, lekin aap apna batch kisi aur time slot mein reschedule zaroor karwa sakte hain."
  },
  {
    question: "Kya course kisi doosre bacche ko transfer kar sakte hain?",
    answer: "Course access individual registered student ke liye hota hai, isliye login ya course transfer nahi kiya ja sakta."
  },
  {
    question: "Kya online payment surakshit (safe) hai?",
    answer: "Ji haan, ThinkNeev par saare payments encrypted aur 100% secure gateway ke zariye hote hain."
  },
  {
    question: "Agar payment kat jaye aur confirmation na aaye toh kya karein?",
    answer: "Chinta na karein! Turant +91 98084 12203 par call karein, humari team turant verify karke update kar degi."
  },

  // --- 6. Safety, Trust, Support & Miscellaneous (86-100) ---
  {
    question: "Kya bacchon ke liye online environment safe hai?",
    answer: "Bilkul! Hum strict child-safety guidelines follow karte hain aur har session trained mentors ki nigrani mein hota hai."
  },
  {
    question: "Kya humara data aur phone number safe rehta hai?",
    answer: "Ji haan, aapki personal jaankari poori tarah surakshit rehti hai aur kisi third-party ke saath share nahi ki jaati."
  },
  {
    question: "Kya India ke bahar (NRI) bacche bhi join kar sakte hain?",
    answer: "Ji haan! International time zones ke hisaab se NRI bacchon ke liye bhi flexible batch timings available hain."
  },
  {
    question: "Kya chote shehron (Tier-2/Tier-3 cities) ke bacche join kar sakte hain?",
    answer: "Bilkul! ThinkNeev ka mission hi yeh hai ki har shehar aur gaon ke bacche ko world-class foundational education mile."
  },
  {
    question: "Admission lene ka sabse aasan tarika kya hai?",
    answer: "Website par 'Courses' mein jaakar 'Buy Course' par click karein ya seedha +91 98084 12203 par call karein."
  },
  {
    question: "Kya Summer Camp ya Holiday Workshops bhi hoti hain?",
    answer: "Ji haan, chhuttiyon ke dauran special creative storytelling aur brain-booster workshops aayojit ki jaati hain."
  },
  {
    question: "Kya aap schools ke saath bhi tie-up karte hain?",
    answer: "Ji haan, workshops aur cognitive skill programs ke liye schools humare 'Contact Us' page ke zariye sampark kar sakte hain."
  },
  {
    question: "Kya main apne dost ko ThinkNeev refer kar sakta hoon?",
    answer: "Bilkul! Aap apne doston aur rishtedaron ko ThinkNeev refer kar sakte hain taaki unke bacchon ko bhi iska laabh mile."
  },
  {
    question: "Agar mujhe course ke baare mein aur detail chahiye toh?",
    answer: "Aap 'Pages' (About & Methodology) section padh sakte hain ya humare counselor se free call par baat kar sakte hain."
  },
  {
    question: "Support desk ka timing kya hai?",
    answer: "Humara admission aur support desk subah 9 baje se raat 8 baje tak aapki sahayata ke liye uplabdh rehta hai."
  },
  {
    question: "Kya WhatsApp par jaankari mil sakti hai?",
    answer: "Ji haan, aap +91 98084 12203 par call ya message karke course brochure aur details le sakte hain."
  },
  {
    question: "Agar mera baccha beech mein bore hone lage toh?",
    answer: "Humare mentors har bacche ki body language aur interest par dhyaan dete hain aur turant activity ya game badal kar unhe engage kar lete hain."
  },
  {
    question: "Kya bacchon ko mobile ya laptop chalana aana zaroori hai?",
    answer: "Nahi, bas shuruat mein parents ko class join karke deni hoti hai, baaki poora session bolkar aur dikhakar karaya jaata hai."
  },
  {
    question: "ThinkNeev join karne ka sahi samay kya hai?",
    answer: "Bacche ke dimaag ka 85% vikaas bachpan mein hota hai—isliye aaj hi shuruat karna sabse sahi samay hai!"
  },
  {
    question: "Thank you! 🙏",
    answer: "Aapka bahut-bahut dhanyavaad! 😊 ThinkNeev par bharosa karne ke liye shukriya. Koi aur sawal ho toh zaroor poochein!"
  }
];


const chatMessages = document.getElementById("chatMessages");
const chatQuestions = document.getElementById("chatQuestions");
const chatSearchInput = document.getElementById("chatSearchInput");

function toggleChat() {
  const chatContainer = document.getElementById("chatContainer");
  chatContainer.classList.toggle("open");
}

function clearChat() {
  if (!chatMessages) return;
  chatMessages.innerHTML =
    '<div class="message bot-msg">Chat clear ho gayi! 👋 Naya sawal chunein ya search karein:</div>';
}

function renderQuestions(list) {
  if (!chatQuestions) return;
  chatQuestions.innerHTML = "";

  if (list.length === 0) {
    chatQuestions.innerHTML =
      '<div style="font-size:12px; color:#64748b; padding:4px;">Koi matching sawal nahi mila. +91 98084 12203 par call karein.</div>';
    return;
  }

  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.classList.add("q-btn");
    btn.innerText = item.question;
    btn.onclick = () => handleQuestionClick(item.question, item.answer);
    chatQuestions.appendChild(btn);
  });
}

function filterQuestions() {
  const query = (chatSearchInput?.value || "").trim().toLowerCase();
  if (!query) {
    renderQuestions(faqData);
    return;
  }

  const filtered = faqData.filter(
    (item) =>
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query)
  );
  renderQuestions(filtered);
}

function handleQuestionClick(question, answer) {
  addMessage(question, "user-msg");
  setTimeout(() => {
    addMessage(answer, "bot-msg");
  }, 350);
}

function addMessage(text, className) {
  if (!chatMessages) return;
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", className);
  msgDiv.innerText = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

renderQuestions(faqData);

//End of Chat Box 

//Whatsapp chat box js
    const contacts = [
      {
        id: 1,
        name: "Rahul Sharma",
        initials: "RS",
        status: "online",
        messages: [
          { text: "Hey! Kaise ho?", type: "received", time: "10:15 AM" },
          { text: "Main badhiya, tum batao?", type: "sent", time: "10:16 AM" }
        ]
      },
      {
        id: 2,
        name: "Priya Verma",
        initials: "PV",
        status: "last seen today at 2:30 PM",
        messages: [
          { text: "Project files bhej di hain.", type: "received", time: "09:45 AM" }
        ]
      },
      {
        id: 3,
        name: "Tech Group",
        initials: "TG",
        status: "Amit, Neha, You",
        messages: [
          { text: "Kal meeting 11 baje hai.", type: "received", time: "Yesterday" }
        ]
      }
    ];

    let activeChatId = 1;

    const chatListEl = document.getElementById("chatList");
    const messagesContainer = document.getElementById("messagesContainer");
    const activeNameEl = document.getElementById("activeName");
    const activeAvatarEl = document.getElementById("activeAvatar");
    const activeStatusEl = document.getElementById("activeStatus");
    const messageForm = document.getElementById("messageForm");
    const messageInput = document.getElementById("messageInput");
    const searchInput = document.getElementById("searchInput");

    function getCurrentTime() {
      const now = new Date();
      return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    function renderChatList(filter = "") {
      chatListEl.innerHTML = "";
      contacts
        .filter((c) => c.name.toLowerCase().includes(filter.toLowerCase()))
        .forEach((contact) => {
          const lastMsg = contact.messages[contact.messages.length - 1];
          const item = document.createElement("div");
          item.className = `chat-item ${contact.id === activeChatId ? "active" : ""}`;
          item.innerHTML = `
            <div class="avatar">${contact.initials}</div>
            <div class="chat-info">
              <div class="chat-top">
                <span class="chat-name">${contact.name}</span>
                <span class="chat-time">${lastMsg ? lastMsg.time : ""}</span>
              </div>
              <div class="chat-preview">${lastMsg ? lastMsg.text : "No messages yet"}</div>
            </div>
          `;
          item.onclick = () => selectChat(contact.id);
          chatListEl.appendChild(item);
        });
    }

    function renderMessages() {
      const contact = contacts.find((c) => c.id === activeChatId);
      activeNameEl.textContent = contact.name;
      activeAvatarEl.textContent = contact.initials;
      activeStatusEl.textContent = contact.status;

      messagesContainer.innerHTML = "";
      contact.messages.forEach((msg) => {
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${msg.type}`;
        msgDiv.innerHTML = `
          ${msg.text}
          <span class="msg-time">${msg.time}</span>
        `;
        messagesContainer.appendChild(msgDiv);
      });

      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function selectChat(id) {
      activeChatId = id;
      renderChatList(searchInput.value);
      renderMessages();
    }

    messageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = messageInput.value.trim();
      if (!text) return;

      const contact = contacts.find((c) => c.id === activeChatId);
      contact.messages.push({
        text,
        type: "sent",
        time: getCurrentTime()
      });

      messageInput.value = "";
      renderMessages();
      renderChatList(searchInput.value);

      // Auto reply demo
      setTimeout(() => {
        contact.messages.push({
          text: "Got it! 👍",
          type: "received",
          time: getCurrentTime()
        });
        if (activeChatId === contact.id) renderMessages();
        renderChatList(searchInput.value);
      }, 900);
    });

    searchInput.addEventListener("input", (e) => {
      renderChatList(e.target.value);
    });

    // Initial render
    renderChatList();
    renderMessages();

//Whatsapp chat box end 