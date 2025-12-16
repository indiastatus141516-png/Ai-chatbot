let box = document.querySelector(".box");
let btn = document.querySelector("#voiceBtn");
let chatMessages = document.getElementById("chatMessages");
let textInput = document.getElementById("textInput");
let sendBtn = document.getElementById("sendBtn");

// Persistent Memory
let userPreferences = JSON.parse(localStorage.getItem("userPreferences")) || { name: "sir", language: "en-IN" };
let conversationHistory = JSON.parse(localStorage.getItem("conversationHistory")) || [];
let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

const speakFunc = (input) => {
  try {
    if ('speechSynthesis' in window) {
      let speakInput = new SpeechSynthesisUtterance(input);
      speakInput.lang = userPreferences.language;
      window.speechSynthesis.speak(speakInput);
    } else {
      console.warn("Speech synthesis not supported in this browser.");
    }
  } catch (error) {
    console.error("Error in speech synthesis:", error);
  }
};

const loadWeather = async () => {
  const weatherContent = document.getElementById("weatherContent");
  weatherContent.innerHTML = "<p>Loading weather...</p>";
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m');
    const data = await response.json();

    const temp = data.current_weather.temperature;
    const windSpeed = data.current_weather.windspeed;
    const weatherCode = data.current_weather.weathercode;

    const weatherDescriptions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow"
    };

    const description = weatherDescriptions[weatherCode] || "Unknown";

    const weatherMessage = `Current weather in Delhi: ${temp}°C, ${description}, Wind speed: ${windSpeed} km/h`;
    weatherContent.innerHTML = `<p>${weatherMessage}</p>`;
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherContent.innerHTML = "<p>Sorry, could not load weather.</p>";
  }
};

window.onload = () => {
  loadConversationHistory();
  loadReminders();
  updateUserName();
  greetingFunc();
  loadWeather();
  loadNews();
  setupEventListeners();
  initCalendar();
};

const setupEventListeners = () => {
  document.getElementById('calcBtn').addEventListener('click', handleCalculator);
  document.getElementById('addReminderBtn').addEventListener('click', addReminder);
  document.getElementById('convertBtn').addEventListener('click', handleCurrencyConvert);
};

const greetingFunc = () => {
  let date = new Date();
  let hour = date.getHours();
  let greeting = "";
  if (hour >= 0 && hour < 12) {
    greeting = `Good morning ${userPreferences.name}, How can I help you!`;
  } else if (hour >= 12 && hour < 16) {
    greeting = `Good afternoon ${userPreferences.name}, How can I help you!`;
  } else {
    greeting = `Good evening ${userPreferences.name}, How can I help you!`;
  }
  speakFunc(greeting);
  addMessage("bot", greeting);
};

const startVoiceInput = () => {
  try {
    if ("webkitSpeechRecognition" in window) {
      let recognition = new webkitSpeechRecognition();
      recognition.lang = "en-US";
      recognition.onresult = (e) => {
        try {
          let spokenText = e.results[0][0].transcript;
          handleCommands(spokenText.toLowerCase());
          box.classList.remove("btn-box");
          btn.innerHTML = `<i class="fa-solid fa-microphone-lines-slash"></i>`;
        } catch (error) {
          console.error("Error processing speech result:", error);
          addMessage("bot", "Sorry, I could not understand that. Please try again.");
        }
      };
      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        addMessage("bot", "Sorry, there was an error with voice recognition. Please try again.");
        box.classList.remove("btn-box");
        btn.innerHTML = `<i class="fa-solid fa-microphone-lines-slash"></i>`;
      };
      recognition.start();
    } else {
      alert("Your browser does not support voice input!");
    }
  } catch (error) {
    console.error("Error starting voice input:", error);
    alert("Error starting voice input. Please try again.");
  }
};

btn.onclick = () => {
  box.classList.add("btn-box");
  btn.innerHTML = `<i class="fa-solid fa-microphone-lines"></i>`;
  startVoiceInput();
};

const handleCommands = (command) => {
  console.log(command);
  const typingDiv = showTypingIndicator();
  setTimeout(() => {
    hideTypingIndicator(typingDiv);
    let response = "";
    if (
      command.includes("hello") ||
      command.includes("hey") ||
      command.includes("hi")
    ) {
      response = "Hello sir , How can I Help you !";
    } else if (
      command.includes("who are you") ||
      command.includes("developed") ||
      command.includes("hu r u")
    ) {
      response = "I Am Virtual Assistance,Developed By Raja Singh !";
    } else if (
      command.includes("open ajay sir 2008 youtube channel") ||
      command.includes("ajay sir 2008") ||
      command.includes("channel")
    ) {
      response = "Opening... Ajay sir 2008 Youtube Channel";
      window.open("https://www.youtube.com/@Ajaysir-yl2fm");
    } else if (command.includes("open Rameshwarm website !") || command.includes("website") || command.includes("ritm website") || command.includes("our college website")) {
      response = "Opening... Rameshwarm official website";
      window.open("https://www.ritm.in/");
    } else if (command.includes("open google ") || command.includes("google")) {
      response = "Opening... Google";
      window.open("https://www.google.com");
    } else if (command.includes("calculator") || command.includes("cal")) {
      response = "Opening... calculator";
      window.open("calculator://");
    } else if (command.includes("open facebook") || command.includes("facebook")) {
      response = "Opening... facebook";
      window.open("https://www.facebook.com");
    } else if (command.includes("open instagram") || command.includes("instagram")) {
      response = "Opening... instagram";
      window.open("https://www.instagram.com");
    } else if (command.includes("tell me time") || command.includes("time")) {
      let time = new Date().toLocaleString(undefined, {hour: 'numeric', minute: 'numeric'});
      response = time;
    } else if (command.includes("tell me date") || command.includes("date")) {
      let date = new Date().toLocaleString(undefined, {day: 'numeric', month: 'long'});
      response = date;
    } else if (command.includes("open youtube ") || command.includes("youtube")) {
      response = "Opening... Youtube !";
      window.open("https://www.youtube.com");
    } else if (command.includes("calculate") || command.includes("math")) {
      response = calculate(command);
    } else if (command.includes("joke")) {
      response = getJoke();
    } else if (command.includes("quote")) {
      response = getQuote();
    } else if (command.includes("weather")) {
      getWeather(command);
      return; // Async function
    } else if (command.includes("news")) {
      loadNews();
      response = "Fetching latest news...";
    } else if (command.includes("currency") || command.includes("convert")) {
      response = "Use the Currency Converter module in the sidebar.";
    } else if (command.includes("my name is")) {
      const name = command.replace("my name is", "").trim();
      userPreferences.name = name;
      localStorage.setItem("userPreferences", JSON.stringify(userPreferences));
      updateUserName();
      response = `Nice to meet you, ${name}!`;
    } else if (command.includes("change language to")) {
      const lang = command.replace("change language to", "").trim().toLowerCase();
      let langCode = "";
      if (lang.includes("french")) langCode = "fr-FR";
      else if (lang.includes("spanish")) langCode = "es-ES";
      else if (lang.includes("german")) langCode = "de-DE";
      else if (lang.includes("english")) langCode = "en-IN";
      if (langCode) {
        userPreferences.language = langCode;
        localStorage.setItem("userPreferences", JSON.stringify(userPreferences));
        response = `Language changed to ${lang}.`;
      } else {
        response = "Sorry, I don't support that language yet.";
      }
    } else {
      response = `This is What I found on Internet regarding ${command}`;
      window.open(`https://www.google.com/search?q=${command}`);
    }
    speakFunc(response);
    addMessage("bot", response);
  }, 1000); // Simulate processing time
};

const calculate = (command) => {
  // Simple calculator for basic operations
  try {
    let expr = command.replace(/calculate|math/g, "").trim();
    let result = eval(expr);
    return `The result is ${result}`;
  } catch {
    return "Sorry, I could not calculate that.";
  }
};

const getJoke = () => {
  const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "Why did the scarecrow win an award? Because he was outstanding in his field!",
    "What do you call fake spaghetti? An impasta!"
  ];
  return jokes[Math.floor(Math.random() * jokes.length)];
};

const getQuote = () => {
  const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
};

const getWeather = async (command) => {
  addMessage("bot", "Fetching weather information...");
  try {
    // Using Open-Meteo API (free, no API key required)
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m');
    const data = await response.json();

    const temp = data.current_weather.temperature;
    const windSpeed = data.current_weather.windspeed;
    const weatherCode = data.current_weather.weathercode;

    const weatherDescriptions = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow"
    };

    const description = weatherDescriptions[weatherCode] || "Unknown";

    const weatherMessage = `Current weather in Delhi: ${temp}°C, ${description}, Wind speed: ${windSpeed} km/h`;
    addMessage("bot", weatherMessage);
  } catch (error) {
    console.error("Error fetching weather:", error);
    addMessage("bot", "Sorry, I could not fetch the weather information right now.");
  }
};

const loadNews = async () => {
  const newsContent = document.getElementById("newsContent");
  newsContent.innerHTML = "<p>Loading news...</p>";
  try {
    const response = await fetch('https://saurav.tech/NewsAPI/top-headlines/category/general/in.json');
    const data = await response.json();
    let newsHtml = '<ul>';
    data.articles.slice(0, 5).forEach(article => {
      newsHtml += `<li><strong>${article.title}</strong><br><a href="${article.url}" target="_blank">${article.description || 'Read more...'}</a></li>`;
    });
    newsHtml += '</ul>';
    newsContent.innerHTML = newsHtml;
  } catch (error) {
    console.error("Error fetching news:", error);
    newsContent.innerHTML = "<p>Sorry, could not load news.</p>";
  }
};

const handleCurrencyConvert = async () => {
  const amount = document.getElementById('amountInput').value;
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;
  const resultDiv = document.getElementById('convertResult');
  if (!amount) {
    resultDiv.innerHTML = '<p>Please enter an amount.</p>';
    return;
  }
  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await response.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);
    resultDiv.innerHTML = `<p>${amount} ${from} = ${converted} ${to} (Rate: 1 ${from} = ${rate} ${to})</p>`;
  } catch (error) {
    console.error("Error converting currency:", error);
    resultDiv.innerHTML = "<p>Sorry, could not convert currency.</p>";
  }
};

const handleCalculator = () => {
  const input = document.getElementById('calcInput').value;
  const resultDiv = document.getElementById('calcResult');
  try {
    const result = eval(input);
    resultDiv.innerHTML = `<p>Result: ${result}</p>`;
  } catch {
    resultDiv.innerHTML = '<p>Invalid expression.</p>';
  }
};

const addReminder = () => {
  const input = document.getElementById('reminderInput');
  const text = input.value.trim();
  if (text) {
    reminders.push({ text, id: Date.now() });
    localStorage.setItem("reminders", JSON.stringify(reminders));
    loadReminders();
    input.value = '';
  }
};

const loadReminders = () => {
  const list = document.getElementById('reminderList');
  list.innerHTML = '';
  reminders.forEach(rem => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${rem.text}</span>
      <button onclick="deleteReminder(${rem.id})">Delete</button>
    `;
    list.appendChild(li);
  });
};

window.deleteReminder = (id) => {
  reminders = reminders.filter(r => r.id !== id);
  localStorage.setItem("reminders", JSON.stringify(reminders));
  loadReminders();
};

const initCalendar = () => {
  const today = new Date();
  document.getElementById('currentDate').innerHTML = `<p>Today: ${today.toDateString()}</p>`;
  generateCalendar(today.getFullYear(), today.getMonth());
};

const generateCalendar = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendar = document.getElementById('calendarDisplay');
  calendar.innerHTML = '';
  // Days header
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  days.forEach(day => {
    const div = document.createElement('div');
    div.className = 'calendar-day calendar-header';
    div.textContent = day;
    calendar.appendChild(div);
  });
  // Empty slots
  for (let i = 0; i < firstDay; i++) {
    const div = document.createElement('div');
    div.className = 'calendar-day';
    calendar.appendChild(div);
  }
  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    const div = document.createElement('div');
    div.className = 'calendar-day';
    div.textContent = day;
    calendar.appendChild(div);
  }
};

const addMessage = (sender, message, save = true) => {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", sender);
  messageDiv.textContent = message;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  if (save) {
    saveMessage(sender, message);
  }
};

const saveMessage = (sender, message) => {
  conversationHistory.push({ sender, message, timestamp: Date.now() });
  localStorage.setItem("conversationHistory", JSON.stringify(conversationHistory));
};

const loadConversationHistory = () => {
  conversationHistory.forEach(({ sender, message }) => {
    addMessage(sender, message, false); // Don't save again
  });
};

const updateUserName = () => {
  document.getElementById('userName').textContent = `Welcome, ${userPreferences.name}`;
};

const showTypingIndicator = () => {
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("typing-indicator");
  typingDiv.innerHTML = '<span></span><span></span><span></span>';
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typingDiv;
};

const hideTypingIndicator = (typingDiv) => {
  if (typingDiv && typingDiv.parentNode) {
    typingDiv.parentNode.removeChild(typingDiv);
  }
};

const handleTextInput = () => {
  const text = textInput.value.trim();
  if (text) {
    addMessage("user", text);
    handleCommands(text.toLowerCase());
    textInput.value = "";
  }
};

sendBtn.addEventListener("click", handleTextInput);
textInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleTextInput();
  }
});