# Advanced Virtual Assistant

A web-based virtual assistant mini project featuring voice interaction, chat interface, and various utility modules like weather, news, currency converter, calculator, calendar, and reminders.

## Features

- **Voice Interaction**: Supports voice commands and speech synthesis for responses.
- **Text Chat**: Text-based input and output with a chat interface.
- **Weather Module**: Displays real-time weather information using Open-Meteo API.
- **News Module**: Fetches and displays latest news headlines.
- **Currency Converter**: Converts currencies using Exchange Rate API.
- **Calculator**: Performs basic mathematical calculations.
- **Calendar**: Shows current date and a simple calendar view.
- **Reminders**: Add and manage personal reminders with persistent storage.
- **Persistent Memory**: Saves user preferences, conversation history, and reminders using localStorage.
- **Multi-Language Support**: Change language for speech synthesis.
- **Responsive Design**: Works on desktop and mobile devices.

## Technologies Used

- **HTML5**: Structure of the web application.
- **CSS3**: Styling and responsive design.
- **JavaScript**: Core functionality, API integrations, and DOM manipulation.
- **APIs**:
  - Open-Meteo API for weather data.
  - NewsAPI for news headlines.
  - Exchange Rate API for currency conversion.
- **Font Awesome**: Icons for UI elements.
- **Google Fonts**: Custom fonts for better typography.

## Installation

1. Clone the repository or download the project files.
2. Open `index.html` in a modern web browser that supports Web Speech API (e.g., Chrome, Firefox).
3. No additional installation or server setup is required as it's a client-side application.

## Usage

1. **Voice Commands**: Click the microphone button to start voice input. Speak commands like "Hello", "Tell me time", "Open Google", "Calculate 2+2", "Weather", etc.
2. **Text Input**: Type messages in the text input field and press Enter or click Send.
3. **Modules**: Use the sidebar modules for specific functionalities:
   - Weather: Automatically loads on page load.
   - News: Loads latest news on page load.
   - Currency Converter: Enter amount and select currencies to convert.
   - Calculator: Enter mathematical expressions to calculate.
   - Calendar: View current date and calendar.
   - Reminders: Add and delete reminders.
4. **Settings**: Click the settings icon to access user preferences (currently basic).

## File Structure

```
virtual-assistant-mini-project/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
├── TODO.md             # Project tasks and progress
├── a--2.gif            # AI assistant image
└── ai-1.gif            # Background animation
```

## Commands Supported

- Greetings: "Hello", "Hey", "Hi"
- Information: "Who are you", "Tell me time", "Tell me date"
- Web Navigation: "Open Google", "Open YouTube", "Open Facebook", etc.
- Calculations: "Calculate [expression]"
- Entertainment: "Joke", "Quote"
- Utilities: "Weather", "News"
- Custom: Set name with "My name is [name]", change language, etc.

## Browser Compatibility

- Chrome: Full support for voice input and output.
- Firefox: Supports voice input with some limitations.
- Safari: Limited support; text input works fully.
- Edge: Good support for modern features.

## Contributing

Feel free to fork the repository and submit pull requests for improvements or new features.

## License

This project is for educational purposes. Feel free to use and modify as needed.

## Developer

Developed by Raja Singh.
