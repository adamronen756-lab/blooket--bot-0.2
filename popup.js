const $ = id => document.getElementById(id);
let coins = 100;
let paused = false;

$("join").addEventListener("click", () => {
  const pin = $("pin").value.trim();
  const nickname = $("nickname").value.trim();
  if (!pin || !nickname) {
    $("notice")?.replaceChildren(document.createTextNode("Enter a demo PIN and nickname first."));
    return;
  }
  $("joinPanel").classList.add("hidden");
  $("controlPanel").classList.remove("hidden");
  $("sessionTitle").textContent = $("game").value;
  $("sessionMeta").textContent = `Demo PIN: ${pin} · Player: ${nickname}`;
  $("notice").textContent = "Connected to your local practice session.";
});

$("leave").addEventListener("click", () => {
  $("controlPanel").classList.add("hidden");
  $("joinPanel").classList.remove("hidden");
  $("helperBox").classList.add("hidden");
});

$("addCoins").addEventListener("click", () => {
  coins += 100;
  $("coins").textContent = coins.toLocaleString();
  $("notice").textContent = "Added 100 demo coins to your local practice balance.";
});

$("leaderboard").addEventListener("click", () => {
  $("notice").textContent = "Practice leaderboard: 1. " + ($("nickname").value.trim() || "You") + " — " + coins + " demo coins. This is a local sample.";
});

$("freeze").addEventListener("click", () => {
  paused = !paused;
  $("freezeLabel").textContent = paused ? "Resume demo" : "Pause demo";
  $("notice").textContent = paused ? "Your local demo is paused." : "Your local demo has resumed.";
});

$("helper").addEventListener("click", () => $("helperBox").classList.toggle("hidden"));

$("explain").addEventListener("click", () => {
  const q = $("question").value.trim();
  $("helperResult").textContent = q
    ? "Study prompt ready: identify what the question is asking, list the relevant facts, and try solving it step by step. This offline extension does not send questions to an AI service."
    : "Type a practice question first.";
});