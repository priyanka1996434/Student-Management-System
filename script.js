const adminButton = document.querySelector(".admin-profile");
const adminDropdown = document.querySelector(".admin-dropdown");

adminButton.addEventListener("click", function() {

    if (adminDropdown.style.display === "block") {
        adminDropdown.style.display = "none";
    } else {
        adminDropdown.style.display = "block";
    }

});
