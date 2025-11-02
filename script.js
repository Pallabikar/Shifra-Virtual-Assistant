let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

// Text to speech
function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-GB";
    window.speechSynthesis.speak(text_speak);
}

// Wish on page load
function wishMe() {
    let hour = new Date().getHours();
    
    if (hour < 12) speak("Good Morning Mam");
    else if (hour < 16) speak("Good Afternoon Mam");
    else speak("Good Evening Mam");
}
window.addEventListener("load", wishMe);

// Speech recognition
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let transcript = event.results[event.resultIndex][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener("click", () => {
    recognition.start();
    btn.style.background = "none";
    voice.style.display = "block";
});

// Commands
function takeCommand(message) {
    btn.style.background = "";  // reset instead of invalid "flex"
    voice.style.display = "none";

    if (message.includes("hello shifra") || message.includes("hi shifra") || message.includes("hi")) {
        speak("Hello Pallabi Mam, how can I help you?");
    }
    else if (message.includes("who are you")) {
        speak("I am your virtual assistant, created by Pallabi Mam.");
    }
    else if (message.includes("how are you")) {
        speak("I am fine Mam.");
    }
    else if (message.includes("open youtube")) {
        speak("Opening YouTube...");
        window.open("https://www.youtube.com", "_blank");
    }
    else if (message.includes("open google")) {
        speak("Opening Google...");
        window.open("https://www.google.com", "_blank");
    }
    else if (message.includes("open instagram")) {
        speak("Opening Instagram...");
        window.open("https://www.instagram.com", "_blank");
    }
    else if (message.includes("open twitter")) {
        speak("Opening Twitter...");
        window.open("https://twitter.com", "_blank");
    }
    else if (message.includes("open linkedin")) {
        speak("Opening LinkedIn...");
        window.open("https://www.linkedin.com", "_blank");
    }
    else if (message.includes("open github")) {
        speak("Opening GitHub...");
        window.open("https://github.com", "_blank");
    }
    else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp Web...");
        window.open("https://web.whatsapp.com", "_blank");
    }
    else if (message.includes("open netflix")) {
        speak("Opening Netflix...");
        window.open("https://www.netflix.com", "_blank");
    }
    else if (message.includes("time")) {
        let time = new Date().toLocaleTimeString();
        speak(`The time is ${time}`);
    }
    else if (message.includes("date")) {
        let date = new Date().toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
        speak(`Today's date is ${date}`);
    }
    else {
        let cleanMsg = message.replace(/shipra|shifra/gi, "");
        let finalText = "This is what I found on the internet regarding " + cleanMsg;
        speak(finalText);
        window.open(`https://www.google.com/search?q=${cleanMsg}`, "_blank");
    }
}
