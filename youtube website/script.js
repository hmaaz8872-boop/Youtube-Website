var menuButton = document.getElementById("menu-button");
var navMenu = document.getElementById("nav-menu");
var navLinks = document.querySelectorAll(".links a");

menuButton.addEventListener("click", function(){
    navMenu.classList.toggle("show-menu");

    var menuIsOpen = navMenu.classList.contains("show-menu");
    menuButton.setAttribute("aria-expanded", menuIsOpen);

    if (menuIsOpen){
        menuButton.setAttribute("aria-label", "Close navigation menu");
    } else {
        menuButton.setAttribute("aria-label", "Open navigation menu");
    }
});

for (var i = 0; i < navLinks.length; i++){
    navLinks[i].addEventListener("click", function(){
        navMenu.classList.remove("show-menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
    });
}
