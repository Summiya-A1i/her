// CHANGE YOUR PASSWORD INSIDE THE QUOTES BELOW:
const SECRET_PASSWORD = "111207";

const unlockBtn = document.getElementById("unlock-btn");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");

function checkPassword() {
  const entered = passwordInput.value.trim().toLowerCase();
  if (entered === SECRET_PASSWORD.toLowerCase()) {
    document.getElementById("lock-screen").classList.remove("active");
    document.getElementById("main-screen").classList.add("active");
  } else {
    errorMsg.textContent = "Wrong password! Try again 🌸";
  }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    checkPassword();
  }
});

// Open one of the boxes
function openSection(sectionId) {
  document.getElementById("main-screen").classList.remove("active");
  document.getElementById(sectionId).classList.add("active");
  window.scrollTo(0, 0);
}

// Go back to the main boxes
function goBack() {
  document.querySelectorAll(".sub-page").forEach(page => {
    page.classList.remove("active");
  });
  document.getElementById("main-screen").classList.add("active");
  window.scrollTo(0, 0);
}

// Open & close the cute scattered mini-cards
function showPopupNote(message) {
  document.getElementById("modal-text").textContent = message;
  document.getElementById("note-modal").classList.add("active");
}

function closePopupNote() {
  document.getElementById("note-modal").classList.remove("active");
}

// Birthday Special 7 Hidden Sparkle Card Images
const bdayCards = {
  1: { tag: "01 / 07 ✨", img: "images/card1.jpg" },
  2: { tag: "02 / 07 🌸", img: "images/card2.jpg" },
  3: { tag: "03 / 07 💌", img: "images/card3.jpg" },
  4: { tag: "04 / 07 🦋", img: "images/card4.jpg" },
  5: { tag: "05 / 07 🌙", img: "images/card5.jpg" },
  6: { tag: "06 / 07 🍓", img: "images/card6.jpg" },
  7: { tag: "07 / 07 👑", img: "images/card7.jpg" }
};

function openBdayCard(num) {
  const card = bdayCards[num];
  if (!card) return;
  document.getElementById('bday-card-tag').innerText = card.tag;
  document.getElementById('bday-card-img').src = card.img;
  document.getElementById('bday-modal').style.display = 'flex';
}
function closeBdayCard(e) {
  if (e.target.id === 'bday-modal') {
    document.getElementById('bday-modal').style.display = 'none';
  }
}

function showEmptyToast(el) {
  el.style.opacity = '0.2';
  const toast = document.getElementById('empty-toast');
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 1800);
}
