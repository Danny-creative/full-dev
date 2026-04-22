const containerEl = document.querySelector('.container');
const buttons = document.querySelectorAll(".nav-btn");
const currentPage = location.pathname.split("/").pop();
const page = document.querySelector('.page')

const careers = ['Frontend Developer', 'Web Designer', 'Freelancer', 'Designer'];
let careerIndex = 0;

let characterIndex = 0;

updateText();

buttons.forEach(btn => {
  if (btn.getAttribute("href") === currentPage) {
    btn.classList.add("active");
  }
});

   // slide transition
   link.addEventListener("click", e => {
    e.preventDefault(); // stop instant navigation

    const target = link.getAttribute("href");

    page.classList.add("slide-out");

    setTimeout(() => {
      window.location.href = target;
    }, 500); // MUST match CSS animation duration
  });


function updateText() {
    characterIndex++
    containerEl.innerHTML = `
    <h1>
    I am ${careers[careerIndex].slice(0,1) === 'I' ? 'an' : 'a'} ${careers[careerIndex].slice(0,characterIndex)}
    </h1>
    `;
    
    if (characterIndex === careers[careerIndex].length) {
        careerIndex++
        characterIndex = 0
    }

    if (careerIndex === careers.length) {
        careerIndex = 0;
    }
    setTimeout(updateText, 300)
}
