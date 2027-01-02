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
  function toggleChat() {
    const chatBox = document.getElementById("chat-container");
    if (chatBox.style.display === "none" || chatBox.style.display === "") {
      chatBox.style.display = "flex";
    } else {
      chatBox.style.display = "none";
    }
  }

  // 1. Apne Sawal aur Jawab yahan set karein
const faqList = [
  {
    question: "Aap kya services dete hain?",
    answer: "Hum [apni service/product] provide karte hain. Zyada jaankari ke liye hamara Services page dekhein."
  },
  {
    question: "Price / Rate kya hai?",
    answer: "Hamari services ke rates ₹[amount] se shuru hote hain. Poori jaankari ke liye apni zaroorat batayein."
  },
  {
    question: "Office timing kya hai?",
    answer: "Hum Somwar se Shanivar, subah 10 baje se shaam 7 baje tak uplabdh hain."
  },
  {
    question: "Aapka Address kahan hai?",
    answer: "Hamara office/store [apna poora address likhein] mein sthit hai."
  },
  {
    question: "Contact Number & Email",
    answer: "Call/WhatsApp: [your phone number] | Email: [your email ID]"
  },
  {
    question: "Delivery kitne din mein hoti hai?",
    answer: "Order confirm hone ke 3 se 5 working days mein delivery ho jaati hai."
  },
  {
    question: "Payment options aur COD?",
    answer: "Ji haan, Cash on Delivery (COD) ke sath UPI, Cards, aur Net Banking bhi uplabdh hai."
  }
];

// Chat box open/close karne ke liye
function toggleChat() {
  const chatContainer = document.getElementById("chat-container");
  if (chatContainer.style.display === "flex") {
    chatContainer.style.display = "none";
  } else {
    chatContainer.style.display = "flex";
  }
}

// Page load hote hi saare question buttons bana dein
window.addEventListener("DOMContentLoaded", () => {
  const questionsArea = document.getElementById("questions-area");
  
  faqList.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "q-btn";
    btn.innerText = item.question;
    btn.onclick = () => selectQuestion(item.question, item.answer);
    questionsArea.appendChild(btn);
  });
});

// Sawal click hone par chat mein dikhane ka logic
function selectQuestion(question, answer) {
  addMessage(question, "user");
  setTimeout(() => {
    addMessage(answer, "bot");
  }, 400);
}

function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msgDiv = document.createElement("div");
  msgDiv.className = "msg " + sender;
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}
