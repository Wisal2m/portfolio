function toggleMenu(){
    const menu = document.querySelector(".menu-links");
    const icon =document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}



// dark mode

  const toggle = document.getElementById('darkToggle');

  toggle.addEventListener('change', function () {
    document.body.classList.toggle('dark-mode', this.checked);
  });
