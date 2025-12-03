const toggleMenu = document.querySelector(".toggle_menu");
const  nav = document.querySelector("nav")
const closebtn = document.querySelector(".closebtn")
toggleMenu.addEventListener('click', () => {
 nav.classList.toggle("active")
})
closebtn.addEventListener("click", () =>{
     nav.classList.toggle("active")
})