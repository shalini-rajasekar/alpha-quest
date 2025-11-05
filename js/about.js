
document.querySelectorAll(".read-more-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const fullDesc = this.nextElementSibling;

        if (fullDesc.style.display === "block") {
            fullDesc.style.display = "none";
            this.textContent = "Read More";
        } else {
            fullDesc.style.display = "block";
            this.textContent = "Read Less";
        }
    });
});

