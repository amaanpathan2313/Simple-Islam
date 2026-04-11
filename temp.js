// 1. Define the audio source URL
const audioUrl = "https://data2.dawateislami.net/download/tilawat-e-quran/ur/mp3/2018/59468.mp3";

// 2. Create a new Audio object
const audio = new Audio(audioUrl);

// 3. Play the audio
// Note: Most browsers require a user interaction (like a click) before audio can play.
audio.play()
  .then(() => {
    console.log("Playback started successfully!");
  })
  .catch((error) => {
    console.error("Playback failed. This is usually due to browser autoplay restrictions:", error);
  });