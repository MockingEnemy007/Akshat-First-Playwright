Day 1 starter for Playwright automation

Run these commands in PowerShell (Windows):

# install dependencies (if not already)
npm install

# install playwright browsers
npx playwright install

# run all tests
npx playwright test

# run only Day 1 test
npx playwright test tests/hello.spec.ts --reporter=list

This workspace contains example Playwright tests under `tests/` folder. Start by running the Day 1 test and then follow the daily tasks provided by your coach.