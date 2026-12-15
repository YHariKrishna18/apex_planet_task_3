// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

});

navbar.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

    });

});


// =====================================
// 2. INTERACTIVE QUIZ
// =====================================

const questions = [

    {
        question: "1. What does HTML stand for?",

        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],

        answer: 0
    },

    {
        question: "2. Which language is used to style webpages?",

        options: [
            "HTML",
            "CSS",
            "Python",
            "Java"
        ],

        answer: 1
    },

    {
        question: "3. Which language makes webpages interactive?",

        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL"
        ],

        answer: 2
    },

    {
        question: "4. Which symbol is used for single-line JavaScript comments?",

        options: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],

        answer: 1
    },

    {
        question: "5. Which method displays an alert box?",

        options: [
            "print()",
            "alert()",
            "display()",
            "show()"
        ],

        answer: 1
    },

    {
        question: "6. Which CSS property changes text color?",

        options: [
            "background",
            "font-size",
            "color",
            "text-style"
        ],

        answer: 2
    },

    {
        question: "7. Which method selects an element by ID?",

        options: [
            "getElementById()",
            "getClass()",
            "selectId()",
            "findElement()"
        ],

        answer: 0
    },

    {
        question: "8. Which function is used to fetch API data?",

        options: [
            "print()",
            "fetch()",
            "alert()",
            "write()"
        ],

        answer: 1
    }

];


let currentQuestion = 0;

let score = 0;

let answered = false;


function loadQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").innerText =
        question.question;

    document.getElementById("progress").style.width =
        `${currentQuestion / questions.length * 100}%`;

    document.getElementById("feedback").innerText = "";

    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";

    question.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.innerText = option;

        button.className = "option-btn";

        button.addEventListener("click", function () {

            checkAnswer(index);

        });

        optionsContainer.appendChild(button);

    });

    document.getElementById("next-btn").disabled = true;

}


function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const correctAnswer =
        questions[currentQuestion].answer;

    const buttons =
        document.querySelectorAll(".option-btn");

    buttons.forEach(function (button, index) {

        button.disabled = true;

        if (index === correctAnswer) {

            button.classList.add("correct");

        }

        if (
            index === selectedIndex &&
            selectedIndex !== correctAnswer
        ) {

            button.classList.add("wrong");

        }

    });


    if (selectedIndex === correctAnswer) {

        score++;

        document.getElementById("feedback").innerText =
            "✓ Correct Answer! Well Done!";

        document.getElementById("feedback").style.color =
            "green";

    } else {

        document.getElementById("feedback").innerText =
            "✗ Wrong Answer! Try the next question.";

        document.getElementById("feedback").style.color =
            "red";

    }

    document.getElementById("next-btn").disabled = false;

}


document.getElementById("next-btn").addEventListener("click", function () {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

});


function showResult() {

    document.getElementById("question").hidden = true;

    document.getElementById("options").hidden = true;

    document.getElementById("feedback").hidden = true;

    document.getElementById("next-btn").hidden = true;

    document.getElementById("question-number").hidden = true;

    document.getElementById("result").hidden = false;

    document.getElementById("progress").style.width = "100%";

    document.getElementById("score").innerText =
        `Your Score: ${score} / ${questions.length}`;

    let message = "";

    if (score === questions.length) {

        message = "Excellent! Perfect Score! 🏆";

    } else if (score >= 5) {

        message = "Great Job! Keep Learning! 🎉";

    } else {

        message = "Good Try! Practice More! 💪";

    }

    document.getElementById("result-message").innerText =
        message;

}


function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    document.getElementById("question").hidden = false;

    document.getElementById("options").hidden = false;

    document.getElementById("feedback").hidden = false;

    document.getElementById("next-btn").hidden = false;

    document.getElementById("question-number").hidden = false;

    document.getElementById("result").hidden = true;

    loadQuestion();

}


// Start Quiz

loadQuestion();


// =====================================
// 3. WEATHER APPLICATION USING API
// =====================================


async function getWeather() {

    const city = document.getElementById("city").value.trim();

    const message =
        document.getElementById("weather-message");

    const result =
        document.getElementById("weather-result");


    if (city === "") {

        message.innerText = "Please enter a city name.";

        return;

    }


    message.innerText = "Fetching weather information...";

    result.hidden = true;


    try {

        // STEP 1: GET CITY LOCATION

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {

            throw new Error("Unable to find city.");

        }

        const geoData = await geoResponse.json();


        if (!geoData.results || geoData.results.length === 0) {

            throw new Error("City not found! Please try again.");

        }


        const location = geoData.results[0];

        const latitude = location.latitude;

        const longitude = location.longitude;


        // STEP 2: FETCH WEATHER DATA

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {

            throw new Error("Unable to fetch weather data.");

        }

        const weatherData = await weatherResponse.json();

        const weather = weatherData.current;


        // STEP 3: WEATHER CONDITIONS

        const conditions = {

            0: ["Clear Sky", "☀️"],

            1: ["Mainly Clear", "🌤️"],

            2: ["Partly Cloudy", "⛅"],

            3: ["Overcast", "☁️"],

            45: ["Foggy", "🌫️"],

            48: ["Foggy", "🌫️"],

            51: ["Light Drizzle", "🌦️"],

            53: ["Drizzle", "🌦️"],

            55: ["Heavy Drizzle", "🌧️"],

            61: ["Light Rain", "🌦️"],

            63: ["Moderate Rain", "🌧️"],

            65: ["Heavy Rain", "🌧️"],

            71: ["Light Snow", "🌨️"],

            73: ["Snow", "❄️"],

            75: ["Heavy Snow", "❄️"],

            80: ["Rain Showers", "🌦️"],

            81: ["Moderate Rain Showers", "🌧️"],

            82: ["Heavy Rain Showers", "⛈️"],

            95: ["Thunderstorm", "⛈️"],

            96: ["Thunderstorm with Hail", "⛈️"],

            99: ["Thunderstorm with Hail", "⛈️"]

        };


        const condition =
            conditions[weather.weather_code] ||
            ["Weather information unavailable", "🌍"];


        // STEP 4: DISPLAY WEATHER INFORMATION

        document.getElementById("city-name").innerText =
            location.name + ", " + location.country;

        document.getElementById("weather-icon").innerText =
            condition[1];

        document.getElementById("temperature").innerText =
            weather.temperature_2m + " °C";

        document.getElementById("condition").innerText =
            condition[0];

        document.getElementById("feels-like").innerText =
            weather.apparent_temperature + " °C";

        document.getElementById("humidity").innerText =
            weather.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            weather.wind_speed_10m + " km/h";


        result.hidden = false;

        message.innerText = "Weather information updated successfully!";


    }

    catch (error) {

        message.innerText = error.message;

    }

}


// Allow Enter key to search weather

document.getElementById("city").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        getWeather();

    }

});