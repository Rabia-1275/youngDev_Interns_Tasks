let popup = document.getElementById("popup");
let nameError = document.getElementById("name-error");
let phoneError = document.getElementById("phone-error");
let emailError = document.getElementById("email-error");
let submitError = document.getElementById("submit-error");

const swiper = new Swiper(".swiper", {
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

function validateName() {
  let name = document.getElementById("contact-name").value.trim();
  if (name.length === 0) {
    nameError.innerHTML = "Name is required";
    return false;
  }
  if (!/^[A-Za-z]+(\s+[A-Za-z]+)+$/.test(name)) {
    nameError.innerHTML = "Write full name";
    return false;
  }
  nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

function validatePhone() {
  let phone = document.getElementById("contact-phone").value.trim();
  if (phone.length === 0) {
    phoneError.innerHTML = "Phone no is required";
    return false;
  }
  if (!/^[0-9]{10}$/.test(phone)) {
    phoneError.innerHTML = "Enter 10-digit number";
    return false;
  }
  phoneError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

function validateEmail() {
  let email = document.getElementById("contact-email").value.trim();
  if (email.length === 0) {
    emailError.innerHTML = "Email is required";
    return false;
  }
  if (!/^[\w._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    emailError.innerHTML = "Email Invalid";
    return false;
  }

  emailError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

function validateForm() {
  if (!validateName() || !validatePhone() || !validateEmail()) {
    submitError.style.display = "block";
    submitError.innerHTML = "Please fix errors to submit";
    setTimeout(() => (submitError.style.display = "none"), 3000);
    return false;
  }
  openPopup();
  return true;
}

function openPopup() {
  popup.classList.add("open-popup");
}

function closePopup() {
  popup.classList.remove("open-popup");
}

document.getElementById("myForm").addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();
});

let hamburger = document.getElementById("hamburger");
let offcanvas = document.getElementById("offcanvas");
let closeBtn = document.getElementById("close-btn");
let overlay = document.getElementById("overlay");

hamburger.addEventListener("click", () => {
  offcanvas.classList.add("open");
  overlay.classList.add("show");
});

closeBtn.addEventListener("click", () => {
  offcanvas.classList.remove("open");
  overlay.classList.remove("show");
});

overlay.addEventListener("click", () => {
  offcanvas.classList.remove("open");
  overlay.classList.remove("show");
});
