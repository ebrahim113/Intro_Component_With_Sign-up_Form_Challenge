const firstNameContainer = document.querySelector(".first-name");
const lastNameContainer = document.querySelector(".last-name");
const emailContainer = document.querySelector(".email");
const passwordContainer = document.querySelector(".password");
const firstNameInput = firstNameContainer.querySelector("input");
const lastNameInput = lastNameContainer.querySelector("input");
const emailInput = emailContainer.querySelector("input");
const emailErrorImg = emailContainer.querySelector("img");
const emailError = emailContainer.querySelector("p.error");
const passwordInput = passwordContainer.querySelector("input");

const textContainers = [
  firstNameContainer,
  lastNameContainer,
  passwordContainer,
];

const inputs = [firstNameInput, lastNameInput, passwordInput];

const submitBtn = document.querySelector('input[type="submit"]');

submitBtn.addEventListener("click", () => {
  if (!/\w+@\w+\.\w+/.test(emailInput.value)) {
    emailErrorImg.style.display = "block";
    emailError.style.display = "block";
    emailInput.className = "error";
    emailInput.style.color = "#ff0000";
    emailInput.style.fontWeight = "var(--font-weight-400)";
  } else {
    emailErrorImg.style.display = "none";
    emailError.style.display = "none";
    emailInput.classList.remove("error");
    emailInput.style.color = "#000000";
  }
  inputs.forEach((input, index) => {
    const errorImg = textContainers[index].querySelector("img");
    const error = textContainers[index].querySelector("p.error");
    if (!input.value) {
      errorImg.style.display = "block";
      error.style.display = "block";
      input.className = "error";
    } else {
      input.classList.remove("error");
      errorImg.style.display = "none";
      error.style.display = "none";
    }
  });
});
