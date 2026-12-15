# CSSBOX

**CSSBOX** is an educational browser game inspired by Tom and Jerry. Players solve short CSS challenges by changing styles in an editor and checking the result on the game board.

## Features

- 20 step-by-step CSS challenges using Grid, Flexbox, selectors, colors, spacing, transforms, and alignment.
- An in-game CSS editor with **Apply CSS**, **Check level**, and hints.
- Player accounts with password hashing and sign-in through Spring Security.
- Account-specific level progress stored in H2.
- A leaderboard that ranks players by their best stars per level.
- Keyboard shortcut **Ctrl + Shift + U** unlocks the level list for preview. It does not mark levels complete or award stars.

## Technologies

- Java 17+
- Spring Boot
- Spring MVC and Spring Security
- Thymeleaf
- Spring Data JPA and H2
- HTML, CSS, and a small amount of JavaScript
- Maven

## Run locally

1. Install Java 17 or newer.
2. From the project root, run:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

3. Open [http://localhost:8081](http://localhost:8081).
4. Create an account to save progress and appear on the leaderboard. Guest play is also available.

H2 stores local data in `./data`. The database folder is ignored by Git so local accounts and scores are not uploaded.

## Project structure

```text
src/main/java/org/example/csssimplegame/
  config/       Spring Security rules
  controller/   Account, lobby, and progress web endpoints
  model/        Player and level-completion entities
  repository/   Database queries through Spring Data JPA
  service/      Registration, progress, and leaderboard logic
  HomeController.java

src/main/resources/
  templates/    Thymeleaf HTML pages
  static/       CSS, JavaScript, and browser assets
  application.yaml
```

## How a level completion is saved

The browser checks whether the player's CSS reaches the level goal. For a signed-in player, it sends the level number and attempt count to Spring Boot. The service calculates stars and saves the best result for that player and level. The leaderboard then totals those best results.

## Team presentation guide

- **Interface:** Thymeleaf templates and CSS styling.
- **Game interaction:** `game.js` connects the editor to the board and contains the 20 challenge definitions.
- **Java backend:** controllers, services, repositories, entities, and Spring Security.

The game interaction script is included to make the CSS editor interactive; the Java backend handles accounts, saved results, and ranking.

## Project status

This is a student learning project. Tom and Jerry artwork is used for educational presentation; CSSBOX is an independent project and is not affiliated with or endorsed by Warner Bros. or the Tom and Jerry franchise owners.
