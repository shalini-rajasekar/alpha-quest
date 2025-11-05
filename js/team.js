 
  // Get popup elements
  const popup = document.getElementById("teamPopup");
  const popupImage = document.getElementById("popupImage");
  const popupName = document.getElementById("popupName");
  const popupRole = document.getElementById("popupRole");
  const popupClose = document.querySelector(".team-popup-close");

  // Attach click event to each team member
  document.querySelectorAll(".team-image-area").forEach(item => {
    item.addEventListener("click", function(e) {
      e.preventDefault();
      const img = this.querySelector("img").src;
      const name = this.closest(".team-single-one-start").querySelector(".title").innerText;
      const role = this.closest(".team-single-one-start").querySelector("p").innerText;

      // Set popup content
      popupImage.src = img;
      popupName.innerText = name;
      popupRole.innerText = role;

      // Show popup
      popup.style.display = "flex";
    });
  });

  // Close popup on X click
  popupClose.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // Close popup when clicking outside content
  window.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
