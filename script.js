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

function folder1(event, page) {
    event.preventDefault();

    const sound = document.getElementById("folderSound1");

    sound.currentTime = 0;
    sound.play();

    setTimeout(function () {
        window.location.href = page;
    }, 310);
}

function folder2(event, page) {
  event.preventDefault();

  const sound = document.getElementById("folderSound2");

  sound.currentTime = 0;
  sound.play();

  setTimeout(function () {
    window.location.href = page;
  }, 300);
}

function teleport(event, page) {
  event.preventDefault();

  const sound = document.getElementById("teleportSound");

  sound.currentTime = 0;
  sound.play();

  setTimeout(function () {
    window.location.href = page;
  }, 400);
}

function meow() {
  const sound = document.getElementById("meowSound");

  sound.currentTime = 0;
  sound.play();
}

function envelope() {
  const sound = document.getElementById("envelopeSound");
  sound.currentTime = 0;
  sound.play();

  document.querySelector(".envelope").style.display = "none";
}