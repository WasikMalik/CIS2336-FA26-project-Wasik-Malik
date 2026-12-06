# UH Sugar Land Student Center Web App

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
│   ├── script.js
|   └── style.css
├── backend/
│   └── app.js
├── package.json
└── README.md
```

## Below is an example of instruction on how to test/run the app (first-time setup). 
## You need to update it to reflect how to test/use your app.

# Running the Project
In VS Code, open a terminal in the project root (the folder containing both frontend and backend) and run:

```bash
npm init -y
npm install express
node backend/app.js

```

Open http://localhost:8080 in a browser and test the interactive web app.

Note: The server must remain running in the terminal while using the website. Booking information is stored temporarily and is cleared when the server restarts.