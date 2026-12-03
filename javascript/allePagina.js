function indexlog(){
  console.log("Is naar Index gegaan");
}

function projectenlog(){
  console.log("Is naar Projecten gegaan");
}

function contactlog(){
  console.log("Is naar Contact gegaan");
}

function hobbylog(){
  console.log("Is naar Hobby's gegaan");
}

function vaardighedenlog(){
  console.log("Is naar Vaardigheden gegaan");
}



function myFunction() {
  var element = document.body;
  element.classList.toggle("dark-mode");
  console.log("andere kleur")
}

function toggleMenu() {
  document.querySelector(".navbar").classList.toggle("menu-open");
}


var countDownDate = new Date("Dec 18, 2026 00:00:00").getTime();

var x = setInterval(function() {

  var now = new Date().getTime();

  var distance = countDownDate - now;

  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("demo").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";

  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000);
