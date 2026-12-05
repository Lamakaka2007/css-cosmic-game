<div align="center">

# 🚀 CSS Space Game

### Learn CSS by guiding a space crew through 20 coding challenges

![Status](https://img.shields.io/badge/status-playable%20prototype-3a9b68?style=flat-square)
![Levels](https://img.shields.io/badge/levels-20-6c9bd2?style=flat-square)
![Java](https://img.shields.io/badge/Java-17-ed8b00?style=flat-square)

</div>

## 🎮 About

CSS Space Game is a browser game for learning CSS through hands-on challenges. Write CSS in the in-game editor, apply it to the board, and guide the crew through increasingly complex formations.

The game includes 20 ordered levels, from basic Grid and Flexbox layouts to combined layout techniques, selectors, colors, transforms, and alignment. A Spring Boot application serves the game page and static files.

## 🧠 What you’ll learn

- Place and arrange elements with **CSS Grid** and **Flexbox**.
- Control direction, wrapping, ordering, spacing, and alignment.
- Use colors, selectors, border radius, transforms, and opacity.
- Combine CSS properties to solve more complex layout challenges.
- See how CSS changes a page through an interactive browser game.

## ✨ Game features

- **20 playable levels**, with a learning goal and optional hint for each challenge.
- In-game CSS editor with **Apply CSS** and **Check level** actions.
- Level list with locked, available, and completed states.
- Progress saved in the browser with `localStorage`.
- Challenges that build from core layout skills to combined techniques.

## 🗺️ The 20 levels

| # | Challenge | Main CSS skill |
| ---: | --- | --- |
| 1 | First Flight | Grid row and column placement |
| 2 | Satellite Pair | Flexbox row layout |
| 3 | Three in a Row | Grid columns |
| 4 | Vertical Formation | Flexbox direction |
| 5 | Center the Formation | Flexbox alignment |
| 6 | Color Signals | Per-element colors |
| 7 | Build a Square | Two-dimensional Grid |
| 8 | Triangle Formation | Explicit Grid placement and spanning |
| 9 | Spread the Team | `justify-content` distribution |
| 10 | Final Docking | Grid gaps and alignment |
| 11 | Orbit Lanes | Grid item alignment |
| 12 | Cargo Carousel | Flex wrapping and line distribution |
| 13 | Flight Order | Flexbox `order` |
| 14 | Reverse Thrusters | Reverse direction, gap, and alignment |
| 15 | Vertical Cargo Grid | Column auto-flow and independent gaps |
| 16 | Comet Spin | Transform and opacity |
| 17 | Docking Bridge | Grid item spanning |
| 18 | Starboard Showcase | Flexbox gap and distribution |
| 19 | Nebula Badges | `:nth-child()` and border radius |
| 20 | Cosmic Command | Combined Grid layout, spanning, gaps, and alignment |

## 🛠️ Technologies

- **Java 17** and **Spring Boot** — application backend.
- **Thymeleaf** — server-rendered game page.
- **HTML**, **CSS**, and **JavaScript** — game interface and interactions.
- **Maven** — project build tool.
- **localStorage** — browser-side progress storage.

## ▶️ Run locally

1. Open the project in IntelliJ IDEA.
2. Run `CssSimpleGameApplication`, or start it with the Maven wrapper:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

3. Open [http://localhost:8081](http://localhost:8081).

---

<div align="center">

**Write CSS. Shape the formation. Explore the web.**

</div>
