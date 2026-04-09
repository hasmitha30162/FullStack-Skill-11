# News Portal — FSAD Skill 11

React API Integration project covering:
- **Part A**: LocalUserList — fetch from `public/users.json`
- **Part B**: UserList — fetch from JSONPlaceholder API
- **Part C**: FakePostList — axios + dropdown filter + refresh
- **Part D**: Dashboard with navigation links

## Setup Instructions

1. Open this folder in VS Code
2. Open terminal and run:

```bash
npm install
npm start
```

3. App opens at http://localhost:3000

## Folder Structure

```
src/
  components/
    Dashboard.jsx       ← Home page with 3 navigation links
    LocalUserList.jsx   ← Part A
    UserList.jsx        ← Part B
    FakePostList.jsx    ← Part C + D
  App.jsx               ← Routes
  App.css               ← Styles
  index.js              ← Entry point
public/
  users.json            ← Local JSON data (6 users)
  index.html
```
