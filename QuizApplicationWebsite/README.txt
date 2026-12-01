# QuizSpark — Quiz Application using Java Collection Framework

A responsive browser-based demonstration website inspired by the uploaded project presentation.

## Run the website
1. Extract `QuizApplicationWebsite.zip`.
2. Open the `QuizApplicationWebsite` folder.
3. Double-click `index.html` to open it in Chrome, Edge, or Firefox.
4. Enter a display name and start the quiz.

No installation, server, or internet connection is required for the quiz logic. Google Fonts are an optional online enhancement; the site uses fallback fonts if unavailable.

## Features
- Display-name entry (demo login; no password collection)
- Rules screen
- 10 shuffled Java / Java Collection Framework multiple-choice questions
- Four options per question
- Halves and Lights hints (one use each)
- Three hearts/lives
- Correct-answer points and streak bonus
- Results, accuracy, and browser-local top-five leaderboard
- Responsive layout for laptop and mobile

## Important project note
The PPT describes a **Java console-based application** using `ArrayList`, `HashMap`, and `Scanner`. This deliverable is a **browser-based frontend demonstration** of the same quiz flow. It uses HTML, CSS, and JavaScript in the browser; it does not execute the Java backend or directly use Java Collection Framework classes. To make the actual website use Java collections, a Java backend (for example, Spring Boot) would need to be added.

The PPT mentions the Halves and Lights hints, hearts, bonus, and ranking but does not specify their exact rules. This demo uses illustrative rules: 3 hearts, one use of each hint, 100 points per correct answer, and a streak bonus capped at 100.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `script.js` — quiz questions, game flow, scoring, hints, and leaderboard
