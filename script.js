console.log("from script file");
window.onload = function () {
  alert("Welcome! Here are 10 facts about David.");
};

const facts = document.querySelectorAll("li");

facts.forEach(item => {
  item.addEventListener("click", () => {
    item.style.background = "#764ba2";
    item.style.color = "white";
  });
});