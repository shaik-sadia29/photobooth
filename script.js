const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photo = document.getElementById("photo");

const startBtn = document.getElementById("startBtn");
const captureBtn = document.getElementById("captureBtn");

// Start camera
startBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    video.srcObject = stream;
  } catch (err) {
    alert("Camera access denied or unavailable.");
    console.error(err);
  }
});

// Capture image
captureBtn.addEventListener("click", () => {
  const context = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  context.drawImage(video, 0, 0);

  // Show captured image
  photo.src = canvas.toDataURL("image/png");
  const link = document.createElement("a");
link.download = "photo.png";
link.href = canvas.toDataURL("image/png");
link.click();
});