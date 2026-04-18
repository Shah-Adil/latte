
const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector("header .navbar");

menuBtn.addEventListener("click" , () => {
    menu.classList.toggle("active");
    menuBtn.classList.toggle("ph-x")
});

window.onscroll = () => {
    menu.classList.remove('active')
    menuBtn.classList.remove("ph-x")

}