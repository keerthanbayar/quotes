const socket = io();

function openPopup() {
  document.getElementById("popup").classList.toggle("hidden");
}

function sendThought() {
  const input = document.getElementById("thoughtInput");

  if (!input.value.trim()) return;

  socket.emit("newThought", {
    text: input.value
  });

  input.value = "";
  openPopup();
}

socket.on("showThought", (data) => {
  createStar(data.text);
});

function createStar(text) {
  const sky = document.getElementById("sky");

  const star = document.createElement("div");
  star.className = "star";

 
  star.style.left = Math.random() * 95 + "%";
  star.style.top = Math.random() * 95 + "%";

  
  const size = Math.random() * 12 + 18;
  star.style.width = size + "px";
  star.style.height = size + "px";

  star.onclick = () => {
    showQuote(text);
  };

  sky.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 180000);
}

function showQuote(text) {
  const popup = document.getElementById("quotePopup");
  const quoteText = document.getElementById("quoteText");

  quoteText.innerText = text;

  popup.classList.remove("hidden");

  setTimeout(() => {
    popup.classList.add("hidden");
  }, 5000);
}