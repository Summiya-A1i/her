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

// Open one of the 3 boxes
function openSection(sectionId) {
  document.getElementById("main-screen").classList.remove("active");
  document.getElementById(sectionId).classList.add("active");
  window.scrollTo(0, 0);
}

// Go back to the 3 boxes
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

const bdayCards = {
    1: { tag: "01 / 07 ✨", title: "Card One", text: "Write your first birthday card message here..." },
    2: { tag: "02 / 07 🌸", title: "Card Two", text: "Write your second birthday card message here..." },
    3: { tag: "03 / 07 💌", title: "Card Three", text: "Write your third birthday card message here..." },
    4: { tag: "04 / 07 🦋", title: "Card Four", text: "Write your fourth birthday card message here..." },
    5: { tag: "05 / 07 🌙", title: "Card Five", text: "Write your fifth birthday card message here..." },
    6: { tag: "06 / 07 🍓", title: "Card Six", text: "Write your sixth birthday card message here..." },
    7: { 
      tag: "07 / 07 🍯 Golden Hour", 
      title: "Peach, Honey & Amber", 
      text: "Write your seventh golden hour birthday wish here... (Don't forget to send me your favorite picture for this spot!)",
      img: "images/p7.jpg"
    }
  };

  function openBdayCard(num) {
    const card = bdayCards[num];
    document.getElementById('bday-card-tag').innerText = card.tag;
    document.getElementById('bday-card-title').innerText = card.title;
    document.getElementById('bday-card-text').innerText = card.text;
    
    const imgEl = document.getElementById('bday-card-img');
    if (card.img) {
      imgEl.src = card.img;
      imgEl.style.display = 'block';
    } else {
      imgEl.style.display = 'none';
    }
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
}
