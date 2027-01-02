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
 // 1. Apne sawaal aur jawaab yahan add karein
  const faqData = [
    {
      question: "Aapki services kya hain?",
      answer: "Hum web design, app development aur digital marketing ki services dete hain."
    },
    {
      question: "Contact kaise karein?",
      answer: "Aap humein contact@example.com par email kar sakte hain ya +91-9876543210 par call karein."
    },
    {
      question: "Office timing kya hai?",
      answer: "Humara office Monday se Saturday, subah 10 baje se shaam 6 baje tak khula rehta hai."
    },
    {
      question: "Pricing kitni hai?",
      answer: "Basic website Rs. 5,000 se shuru hoti hai. Detailed quote ke liye humein call karein."
    }
  ];

  const chatMessages = document.getElementById("chatMessages");
  const questionButtons = document.getElementById("questionButtons");

  // 2. Har sawaal ke liye button banana
  faqData.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "q-btn";
    btn.innerText = item.question;
    
    // Jab user button par click kare
    btn.onclick = () => handleQuestionClick(item.question, item.answer);
    
    questionButtons.appendChild(btn);
  });

  // 3. Click hone par message dikhane ka function
  function handleQuestionClick(question, answer) {
    // User ka sawaal chat mein add karein
    addMessage(question, "user-message");

    // Thode delay ke baad Bot ka jawaal dikhayein (asli chat jaisa feel dene ke liye)
    setTimeout(() => {
      addMessage(answer, "bot-message");
    }, 400);
  }

  function addMessage(text, className) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${className}`;
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);

    // Chat ko automatically neeche scroll karein
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  //End of Chat Box 