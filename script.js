const typed = document.getElementById("typing");
const output = document.getElementById("Output");

const commands = {
  help: "<b>Help:</b><br><b>about:</b> Gives additional information about me",
  about: "I like working on my own little projects, a lot of which youll be able to find on this site (soon) I also like drawing, and making pixel art sometimes",
  ":3": ":3",  "detonator sucks balls": "correct", "opinion on detonator": "he sucks",
  "season 3 when": "never you bomboclat",
};

typed.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const command = typed.value.trim().toLowerCase();

    if (Object.hasOwn(commands, command)) {
      output.innerHTML = commands[command];
    } else {
      output.textContent = "command not found: " + command;
    }

    typed.value = "";
  }
  });
