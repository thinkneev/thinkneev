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


  // Chat Window Open/Close karne ka function
  const faqData = [
    {
      question: "Aapki services kya hain?",
      answer: "Hum Web Design, App Development aur Digital Marketing ki services dete hain."
    },
    {
      question: "Office timing kya hai?",
      answer: "Humara office Monday se Saturday, subah 10 baje se shaam 6 baje tak khula rehta hai."
    },
    {
      question: "Contact kaise karein?",
      answer: "Aap humein contact@example.com par email kar sakte hain ya +91-9876543210 par call kar sakte hain."
    },
    {
      question: "Pricing details kya hain?",
      answer: "Basic website ₹5,000 se shuru hoti hai. Detailed quote ke liye humein call karein."
    }
  ];

  const chatToggleBtn = document.getElementById("chatToggleBtn");
  const chatContainer = document.getElementById("chatContainer");
  const closeChatBtn = document.getElementById("closeChatBtn");
  const chatMessages = document.getElementById("chatMessages");
  const questionsBox = document.getElementById("questionsBox");

  // Chat Box Open/Close karne ka logic
  chatToggleBtn.addEventListener("click", () => {
    chatContainer.classList.toggle("active");
  });

  // Header ke 'X' button se band karne ka logic
  closeChatBtn.addEventListener("click", () => {
    chatContainer.classList.remove("active");
  });

  // Questions load karne ka function
  function loadQuestions() {
    faqData.forEach((item) => {
      const btn = document.createElement("button");
      btn.classList.add("q-btn");
      btn.innerText = item.question;
      btn.onclick = () => handleQuestionClick(item.question, item.answer);
      questionsBox.appendChild(btn);
    });
  }

  // Question click hone par jawab dikhane ka function
  function handleQuestionClick(question, answer) {
    const userDiv = document.createElement("div");
    userDiv.classList.add("message", "user-msg");
    userDiv.innerText = question;
    chatMessages.appendChild(userDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const botDiv = document.createElement("div");
      botDiv.classList.add("message", "bot-msg");
      botDiv.innerText = answer;
      chatMessages.appendChild(botDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 400);
  }

  loadQuestions();
  //End of Chat Box 