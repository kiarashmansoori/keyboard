let pressedKeys = {};

document.addEventListener("keydown", (event) => {
  const keyElement = document.getElementById(event.code);
  if (keyElement && !pressedKeys[event.code]) {
    keyElement.classList.add("btn2");
  }
});

document.addEventListener("keyup", (event) => {
  const keyElement = document.getElementById(event.code);
  if (keyElement) {
    keyElement.classList.remove("btn2");
  }
});
