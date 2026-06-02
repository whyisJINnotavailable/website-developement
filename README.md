# FCIT Student Portal

A front-end demo website for the FCIT Student Association interactive platform.

## What was kept

The website keeps the existing feature direction:

- Student/Admin demo login
- Main page after login
- Activity Center with event search, filtering, and registration
- Digital registration ticket ID
- Timetable section
- Quick feedback
- Feedback form and tracking ID
- Community discussion board
- Like button demo
- About FCITSA page
- Sponsor placeholder area
- Admin-only dashboard
- Bottom-right developer credit
- Icon support using `icon.png` or `icon.jpeg`
- Responsive layout for phone preview

## What was redesigned

Core idea: **smooth and tech smart**.

Updated transitions:

- Wrong login:
  - Log In button locks while the error animation is running
  - Full-screen smooth red damage flash
  - Login card shake effect
- Correct login:
  - Login window reduces smoothly into the middle and disappears
  - Main dashboard appears using many evenly divided white pixel tiles
  - The pixel tiles reveal the main content from left to right
- Tab switching:
  - Smooth panel fade, blur, and slide transition
- Search/filter updates:
  - Smart refresh animation instead of sudden content changes
- New feedback/post:
  - Newly added item gets a soft glow entrance
- Modal:
  - Registration window opens with smooth scale/fade transition
- Toast messages:
  - Replaces normal browser alert for a smoother website feel

## Demo Login Accounts

```text
Student:
username: student
password: student123

User alias:
username: user
password: user123

Admin:
username: admin
password: admin123
```

## Website Icon

Place your logo beside `index.html` using one of these names:

```text
icon.png
icon.jpeg
```

The website tries `icon.png` first, then `icon.jpeg`.

## File structure

```text
index.html
style.css
script.js
README.md
put-icon-here.txt
```

## How to run

Open the folder in VS Code, then right click:

```text
index.html → Open with Live Server
```

## Important note

This is still a front-end prototype. Login credentials are written in `script.js`, so this is not secure for real public use. A real system needs a backend and database.
