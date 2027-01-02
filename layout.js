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
  const faqData = [
    {
      question: "Aapki services kya hain?",
      answer: "Hum Web Design, Development aur SEO services provide karte hain."
    },
    {
      question: "Timing kya hai?",
      answer: "Humara office Monday se Saturday, subah 10 baje se shaam 6 baje tak khula rehta hai."
    },
    {
      question: "Contact kaise karein?",
      answer: "Aap hume support@example.com par email kar sakte hain ya +91-9876543210 par call karein."
    },
    {
      question: "Pricing kya hai?",
      answer: "Basic website ₹5,000 se shuru hoti hai. Details ke liye contact karein."
    }
  ];

  const chatMessages = document.getElementById("chatMessages");
  const chatQuestions = document.getElementById("chatQuestions");

  // 2. Page load hote hi saare questions ke buttons bana dein
  faqData.forEach((item) => {
    const btn = document.createElement("button");
    btn.classList.add("q-btn");
    btn.innerText = item.question;
    
    // Click karne par kya hoga
    btn.onclick = () => handleQuestionClick(item.question, item.answer);
    
    chatQuestions.appendChild(btn);
  });

  // 3. Click handle karne ka function
  function handleQuestionClick(question, answer) {
    // User ka sawal screen par dikhayein
    addMessage(question, "user-msg");

    // Thoda delay dekar Bot ka jawab dikhayein (asli chat jaisa feel dene ke liye)
    setTimeout(() => {
      addMessage(answer, "bot-msg");
    }, 400);
  }

  // Message add karne aur auto-scroll karne ka function
  function addMessage(text, className) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", className);
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);

    // Chat ko niche scroll karein taaki naya message dikhe
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  //End of Chat Box 