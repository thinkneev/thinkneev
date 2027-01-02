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
  {
    question: "Kaun-kaun se courses hain?",
    answer: "Humare paas 3-14 saal ke bacchon ke liye Little Explorers (Ages 3-6), Young Thinkers Lab (Ages 7-10), aur Future Leaders (Ages 11-14) programs hain."
  },
  {
    question: "Course ki fees kitni hai?",
    answer: "Foundation course ₹100 se shuru hota hai. Baaki programs ₹8,499 aur ₹9,999 ke hain."
  },
  {
    question: "Free Demo kaise book karein?",
    answer: "Aap 'Contact Us' page par form bhar kar ya +91 98084 12203 par call karke Free Demo book kar sakte hain."
  },
  {
    question: "Kya refund policy hai?",
    answer: "Ji haan! Enrollment ke pehle 7 din (2 sessions tak) mein 100% no-questions-asked refund milta hai."
  }
];

const chatMessages = document.getElementById("chatMessages");
const chatQuestions = document.getElementById("chatQuestions");

// Page load hote hi buttons banayein
if (chatQuestions) {
  faqData.forEach((item) => {
    const btn = document.createElement("button");
    btn.classList.add("q-btn");
    btn.innerText = item.question;
    btn.onclick = () => handleQuestionClick(item.question, item.answer);
    chatQuestions.appendChild(btn);
  });
}

function handleQuestionClick(question, answer) {
  addMessage(question, "user-msg");
  setTimeout(() => {
    addMessage(answer, "bot-msg");
  }, 400);
}

function addMessage(text, className) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", className);
  msgDiv.innerText = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

  //End of Chat Box 