console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/downArrow.png",
  "images/MC_Missing_Poster.png",
  "sounds/alarm.mp3",
  "images/VHSCreepyDoor.png",
  "images/VHSEllie.png",
  "sounds/right_answer.mp3",
  "images/VHSLocked.png",
  "images/videos/intro.mp4"
);
