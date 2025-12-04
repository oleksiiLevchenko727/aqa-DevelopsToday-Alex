AQA DevelopsToday Project

This project contains automated tests for a playlist system using Playwright for UI testing.
────────────────────────────────────────────────────────────────────────────────────────────
Project Structure
aqa-playlist-project/
├── fixtures
│     └── expectedSongs.ts
├── page-objects    
│     └── playlistFunctionality.page.ts
├── tests
│     └── playList.spec.ts
├── .eslintrc.js
├── .prettierrc.js
├── package-lock.json 
├── package.json     
├── playwright.config.js                                  
└── README.md  
────────────────────────────────────────────────────────────────────────────────────────────                   
Installation
Clone or create the project folder:
git clone https://github.com/oleksiiLevchenko727/aqa-DevelopsToday-Alex.git
aqa-DevelopsToday-Alex
cd aqa-playlist-project
────────────────────────────────────────────────────────────────────────────────────────────
Install dependencies:

npm install
────────────────────────────────────────────────────────────────────────────────────────────
Install Playwright browsers:

npx playwright install
────────────────────────────────────────────────────────────────────────────────────────────
Test Functionality

This project covers UI testing for the playlist system.
────────────────────────────────────────────────────────────────────────────────────────────
Useful Commands

Check Playwright version

npx playwright --version

npm run test
Run all UI tests
────────────────────────────────────────────────────────────────────────────────────────────