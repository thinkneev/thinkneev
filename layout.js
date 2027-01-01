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

  // Sawal aur Jawab yahan set karein
  const responses = {
"hi": "Hello! How can I help you today? / Namaste! Main aapki kya madad kar sakta hoon?",
"hello": "Hello! Welcome to our website. / Namaste! Hamari website par aapka swagat hai.",
"namaste": "Namaste! Main aapki kya sahayata kar sakta hoon?",
"how are you": "I am doing great! How can I assist you?",
"kaise ho": "Main bilkul badhiya hoon! Bataiye aapki kya madad karoon?",
"services": "We provide [your service/product]. Visit our Services page for more details.",
"kya karte ho": "Hum [apni service/product] provide karte hain. Zyada jaankari ke liye hamara Services page dekhein.",
"price": "Our plans/products start from ₹[amount]. Please share your requirements for an exact quote.",
"rate": "Hamari services ke rates ₹[amount] se shuru hote hain.",
"cost": "The starting cost is ₹[amount].",
"kitne ka hai": "Iski shuruati keemat ₹[amount] hai. Poori jaankari ke liye apni zaroorat batayein.",
"timing": "We are open Monday to Saturday, from 10:00 AM to 7:00 PM.",
"samay": "Hum Somwar se Shanivar, subah 10 baje se shaam 7 baje tak uplabdh hain.",
"open": "Our office is open from 10 AM to 7 PM (Mon-Sat).",
"location": "Our office is located at [your city/address].",
"address": "Hamara address hai: [apna poora address likhein].",
"kahan hai": "Hamara office/store [apna shehar/address likhein] mein sthit hai.",
"contact": "You can call or WhatsApp us at [your phone number].",
"number": "Hamara contact number hai: [apna phone number].",
"email": "You can email us at [your email ID] / Aap humein [apni email ID] par mail kar sakte hain.",
"delivery": "Delivery takes 3 to 5 working days after order confirmation.",
"kab milega": "Order confirm hone ke 3 se 5 working days mein delivery ho jaati hai.",
"payment": "We accept UPI, Debit/Credit Cards, Net Banking, and Cash on Delivery (COD).",
"cod": "Yes, Cash on Delivery (COD) is available. / Ji haan, COD uplabdh hai.",
"thanks": "You're welcome! Let me know if you need anything else.",
"thank you": "You're welcome! Happy to help.",
"dhanyawad": "Aapka swagat hai! Agar koi aur sawal ho toh zaroor poochein.",
"bye": "Goodbye! Have a great day ahead. / Alvida! Aapka din shubh ho."
  };

  function sendMessage() {
    const inputField = document.getElementById("user-input");
    const userText = inputField.value.trim();
    if (!userText) return;

    addMessage(userText, "user");
    inputField.value = "";

    const lowerText = userText.toLowerCase();
    let botReply = "Maaf kijiye, mujhe yeh samajh nahi aaya. Kripya 'price', 'contact', ya 'timing' ke baare mein puchein.";

    for (let key in responses) {
      if (lowerText.includes(key)) {
        botReply = responses[key];
        break;
      }
    }

    setTimeout(() => addMessage(botReply, "bot"), 400);
  }

  function addMessage(text, sender) {
    const chatBox = document.getElementById("chat-box");
    const msgDiv = document.createElement("div");
    msgDiv.className = "msg " + sender;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
//End of chat box