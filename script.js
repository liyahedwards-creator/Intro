function hideModal() {
  document.getElementById("myModal").style.display = "none";
  document.getElementById("vid").style.display = "block";
  document.getElementById("vid").play();
   document.getElementById("rightt").play();
}

vid.addEventListener("ended", function () {
  window.location.href = "https://ashcash-22.github.io/Sister-Location-Escape/";
});
