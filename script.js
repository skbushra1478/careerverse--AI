console.log("CareerVerse AI Dashboard loaded successfully.");

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function (item) {

    item.addEventListener("click", function (event) {

        event.preventDefault();

        navItems.forEach(function (nav) {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        const pageName = item.textContent.trim();

        console.log("Selected page:", pageName);

    });

});