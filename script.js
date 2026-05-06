// carousel code from w3schools
let slideIndex = 1;
  showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
  }

function currentSlide(n) {
    showSlides(slideIndex = n);
  }

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) {
      slideIndex = 1;
    }

    if (n < 1) {
      slideIndex = slides.length;
    }

    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}

// when folder tab is clicked, it plays the sound for 310ms before going to the page
function folder1(event, page) {
    event.preventDefault();

    const sound = document.getElementById("folderSound1");

    sound.currentTime = 0;
    sound.play();

    setTimeout(function () {
        window.location.href = page;
    }, 310);
}


// when back button is clicked, it plays the sound for 300 before going to the page
function folder2(event, page) {
  event.preventDefault();

  const sound = document.getElementById("folderSound2");

  sound.currentTime = 0;
  sound.play();

  setTimeout(function () {
    window.location.href = page;
  }, 300);
}


// when world element is clicked, it plays the sound for 400ms before going to the page
function teleport(event, page) {
  event.preventDefault();

  const sound = document.getElementById("teleportSound");

  sound.currentTime = 0;
  sound.play();

  setTimeout(function () {
    window.location.href = page;
  }, 400);
}


// when cat is clicked, it plays the meow sound
function meow() {
  const sound = document.getElementById("meowSound");

  sound.currentTime = 0;
  sound.play();
}


// when envelope is clicked, it plays the sound, then disappears (display=none)
function envelope() {
  const sound = document.getElementById("envelopeSound");
  sound.currentTime = 0;
  sound.play();

  document.querySelector(".envelope").style.display = "none";
}