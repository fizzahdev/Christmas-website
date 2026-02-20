// // Simple button click effect

// document.querySelectorAll(".btn").forEach(button => {
//   button.addEventListener("click", function () {
//     alert("Merry Christmas! 🎄✨");
//   });
// });
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("🎄 Merry Christmas!");
  });
});
 
document.querySelectorAll(".heart").forEach(heart => {
    heart.addEventListener("click", function() {
        this.classList.toggle("active");
        this.innerHTML = this.classList.contains("active") ? "♥" : "♡";
    });
});
