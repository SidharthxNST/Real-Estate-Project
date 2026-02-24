let a = document.getElementById("search");
let b = document.getElementById("search-btn");
b.addEventListener("click", function () {
    let val = a.value.toLowerCase()
    if (val === 'home') {
        window.location.href = 'property.html';
    }
    else {
        alert("Page nahi bana paya")
    }
})

let facebookIcon = document.getElementById("facebook");
if (facebookIcon) {
    facebookIcon.addEventListener("click", function () {
        window.location.href = 'https://www.facebook.com/';
    });
}

let instagramIcon = document.getElementById("instagram");
if (instagramIcon) {
    instagramIcon.addEventListener("click", function () {
        window.location.href = 'https://www.instagram.com/';
    });
}

let linkedinIcon = document.getElementById("linkedin");
if (linkedinIcon) {
    linkedinIcon.addEventListener("click", function () {
        window.location.href = 'https://www.linkedin.com/';
    });
}
