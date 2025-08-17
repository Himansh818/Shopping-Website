const searchIcon = document.querySelector(".fa-magnifying-glass");
    const search = document.querySelector("#searchBox");

    function fadeInRight(element){
        if (element) {
        element.classList.add("fade-in-right");
      }
    }

    searchIcon.addEventListener("click",()=>{
      if(search.style.display === 'none'){
        search.style.display = 'flex';
        fadeInRight(search);
      }else{
        search.style.display = 'none';
      }
    });

    
const ctas = document.querySelectorAll(".cta")
const popup = document.querySelector(".popupOverlay");
    ctas.forEach((btn) => {
        btn.addEventListener("click", () => {
        popup.style.display = "flex";      // Show popup
        body.classList.add("blur");        // Blur background
  });
});

// Close popup on click outside image
    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.style.display = "none";
        body.classList.remove("blur");
      }
    });