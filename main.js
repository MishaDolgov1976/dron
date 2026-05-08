var testimonialSwiper = new Swiper(".testimonials-swiper", {
  spaceBetween: 30,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

/**
 email JS
 */
const contactForm = document.getElementById("contact-form"),
  contactName = document.getElementById("contact-name"),
  contactEmail = document.getElementById("contact-email"),
  contactMessage = document.getElementById("contact-message"),
  message = document.getElementById("message");
const sendEmail = (e) => {
  e.preventDefault();

  if (
    contactName.value === "" ||
    contactEmail.value === "" ||
    contactMessage.value === ""
  ) {
    message.classList.remove("color-first");
    message.classList.add("color-red");

    message.textContent = "Заполните все поля";

    setTimeout(() => {
      message.textContent = "";
    }, 3000);
  } else {
    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", "#contact-form", "#")
      .then(
        () => {
          message.classList.add("color-first");

          message.textContent = "Письмо отправлено";

          setTimeout(() => {
            message.textContent = "";
          }, 5000);
        },
        (error) => {
          alert("Ошибка. Письмо не отправлено.", error);
        },
      );
    contactName.value = "";
    contactEmail.value = "";
    contactMessage.value = "";
  }
};
contactForm.addEventListener("submit", sendEmail);


/*Menu show start */
const navToggle = document.getElementById("nav-toggle"),
  navMenu = document.getElementById("nav-menu");

/*Menu toggle */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
  });
}
/*Корректно работает только в разделе КОНТАКТЫ больше ни где не работает!!!! */