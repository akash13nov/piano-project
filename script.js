const sounds = {
  KeyA: new Audio("./sound/1.mp3"),
  KeyB: new Audio("./sound/2.mp3"),
  KeyC: new Audio("./sound/3.mp3"),
  KeyD: new Audio("./sound/4.mp3"),
  KeyE: new Audio("./sound/5.mp3"),
  KeyF: new Audio("./sound/6.mp3"),
  KeyG: new Audio("./sound/7.mp3"),
  KeyH: new Audio("./sound/8.mp3"),
  KeyI: new Audio("./sound/9.mp3"),
  KeyJ: new Audio("./sound/10.mp3"),
  KeyK: new Audio("./sound/11.mp3"),
  KeyL: new Audio("./sound/12.mp3"),
  KeyM: new Audio("./sound/13.mp3"),
  KeyN: new Audio("./sound/14.mp3"),
};

const keys = document.querySelectorAll(".key");
const body = document.querySelector("body");

body.addEventListener("keydown", function (event) {
  const audio = sounds[event.code];
  if (audio) {
    audio.currentTime = 0;
    audio.play();
  }
});

keys.forEach(function (button) {
  button.addEventListener("click", function () {
    let keyName = "Key" + button.innerText;
    let audio = sounds[keyName];
    if (audio) {
      audio.currentTime = 0;
      audio.play();
    }

    button.classList.add("active");
    setTimeout(function () {
      button.classList.remove("active");
    }, 300);
  });
});
