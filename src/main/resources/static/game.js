const editor = document.querySelector("#code-editor");
const ship = document.querySelector(".ship");
const target = document.querySelector(".target");
const cubes = document.querySelectorAll(".cube");
const formation = document.querySelector(".formation");
const feedback = document.querySelector("#feedback");
const title = document.querySelector(".instructions h1");
const instruction = document.querySelector(".instructions p");
const levelList = document.querySelector("#level-list");
const progressText = document.querySelector("#progress-text");
const hintButton = document.querySelector("#hint-button");
const hintText = document.querySelector("#hint-text");
const skillText = document.querySelector("#skill-text");

const playerStyles = document.createElement("style");
document.head.appendChild(playerStyles);

const levels = [
    {
        title: "Level 1: Jerry's Great Escape",
        instruction: "Move the ship to column 5, row 5.",
        skill: "Place an element in CSS Grid using its row and column.",
        hint: "Change the ship's grid-column and grid-row.",
        code: ".ship {\n    grid-column: 1;\n    grid-row: 1;\n}",
        check: () => Number(getComputedStyle(ship).gridColumnStart) === 5 &&
                     Number(getComputedStyle(ship).gridRowStart) === 5
    },
    {
        title: "Level 2: Twin Cheese Pieces",
        instruction: "Place two cubes side by side with flexbox.",
        skill: "Arrange elements in a row with Flexbox.",
        hint: "Flexbox starts with display: flex.",
        count: 2,
        code: ".formation {\n    display: block;\n}",
        check: () => getComputedStyle(formation).display === "flex" &&
                     getComputedStyle(formation).flexDirection === "row"
    },
    {
        title: "Level 3: Cheese Lineup",
        instruction: "Arrange all three cubes in one row with CSS Grid.",
        skill: "Create columns with CSS Grid.",
        hint: "Use grid-template-columns to create three columns.",
        count: 3,
        code: ".formation {\n    display: grid;\n    grid-template-columns: repeat(1, 48px);\n}",
        check: () => getComputedStyle(formation).display === "grid" &&
                     getComputedStyle(formation).gridTemplateColumns.split(" ").length === 3 && getComputedStyle(formation).gridTemplateRows.split(" ").length === 1
    },
    {
        title: "Level 4: Pantry Climb",
        instruction: "Stack the three cubes in a column using flex-direction.",
        skill: "Arrange Flexbox items in a column.",
        hint: "Look at the flex-direction property.",
        count: 3,
        code: ".formation {\n    display: flex;\n    flex-direction: row;\n}",
        check: () => getComputedStyle(formation).display === "flex" &&
                     getComputedStyle(formation).flexDirection === "column"
    },
    {
        title: "Level 5: Center the Cheese",
        instruction: "Center all three cubes horizontally and vertically.",
        skill: "Align items horizontally and vertically.",
        hint: "One flex property moves items horizontally, the other vertically.",
        count: 3,
        code: ".formation {\n    display: flex;\n    justify-content: flex-start;\n    align-items: flex-start;\n}",
        check: () => {
            const style = getComputedStyle(formation);
            return style.display === "flex" &&
                   style.justifyContent === "center" &&
                   style.alignItems === "center";
        }
    },
        {
            title: "Level 6: Cheese Colors",
            instruction: "Color the cubes blue, yellow, and red with background-color.",
            skill: "Set a different color for each element.",
            hint: "Set background-color separately for each cube.",
            count: 3,
            code: ".cube:nth-child(1) { background-color: black; }\n.cube:nth-child(2) { background-color: black; }\n.cube:nth-child(3) { background-color: black; }",
            check: () =>
                ["rgb(0, 0, 255)", "rgb(77, 163, 255)"].includes(getComputedStyle(cubes[0]).backgroundColor) &&
                getComputedStyle(cubes[1]).backgroundColor === "rgb(255, 255, 0)" &&
                getComputedStyle(cubes[2]).backgroundColor === "rgb(255, 0, 0)"
        },
        {
            title: "Level 7: The Pantry Shelf",
            instruction: "Arrange four cubes in a 2 × 2 grid.",
            skill: "Build a grid with two columns and two rows.",
            hint: "Create two columns and two rows with CSS Grid.",
            count: 4,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "grid" &&
                    style.gridTemplateColumns.split(" ").length === 2 &&
                    style.gridTemplateRows.split(" ").length === 2;
            }
        },
        {
            title: "Level 8: Cheese Pyramid",
            instruction: "Use Grid to arrange three cubes like a triangle.",
            skill: "Place items in Grid cells and span columns.",
            hint: "Put two cubes in the first row and center the third below them.",
            count: 3,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); }",
            check: () => {
                const first = getComputedStyle(cubes[0]);
                const second = getComputedStyle(cubes[1]);
                const third = getComputedStyle(cubes[2]);

                return getComputedStyle(formation).display === "grid" &&
                    first.gridColumnStart === "1" && first.gridRowStart === "1" &&
                    second.gridColumnStart === "2" && second.gridRowStart === "1" &&
                    third.gridColumnStart === "1" && ["3", "span 2"].includes(third.gridColumnEnd) &&
                    third.gridRowStart === "2";
            }
        },
        {
            title: "Level 9: Share the Cheese",
            instruction: "Place three cubes across the row with space-between.",
            skill: "Distribute items evenly with justify-content.",
            hint: "Find the justify-content value that spreads items apart.",
            count: 3,
            code: ".formation { display: flex; justify-content: flex-start; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "flex" &&
                    style.flexDirection === "row" &&
                    style.justifyContent === "space-between";
            }
        },
        {
            title: "Level 10: The Great Cheese Stack",
            instruction: "Build and center a 2 × 2 formation with a 16px gap.",
            skill: "Set gaps and alignment in CSS Grid.",
            hint: "Set two grid gaps, then center the grid inside its container.",
            count: 4,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "grid" &&
                    style.gridTemplateColumns.split(" ").length === 2 &&
                    style.gridTemplateRows.split(" ").length === 2 &&
                    style.columnGap === "16px" &&
                    style.rowGap === "16px" &&
                    style.justifyContent === "center" &&
                    style.alignContent === "center";
            }
        },
        {
            title: "Level 11: Shelf-Side Squares",
            instruction: "Arrange four cubes in two columns and align them to the right of each cell.",
            skill: "Align Grid items inside their cells.",
            hint: "Use a two-column Grid and set justify-items to end.",
            count: 4,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); justify-items: start; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "grid" &&
                    style.gridTemplateColumns.split(" ").length === 2 &&
                    style.justifyItems === "end";
            }
        },
        {
            title: "Level 12: Cheese Delivery",
            instruction: "Wrap the cubes into short rows and spread the rows apart vertically.",
            skill: "Wrap Flexbox items and distribute wrapped lines.",
            hint: "Set flex-wrap to wrap, max-width to 140px, and use align-content: space-between.",
            count: 4,
            code: ".formation { display: flex; flex-wrap: nowrap; align-content: flex-start; max-width: 296px; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "flex" &&
                    style.flexWrap === "wrap" &&
                    style.alignContent === "space-between" &&
                    style.maxWidth === "140px";
            }
        },
        {
            title: "Level 13: Jerry's Sneaky Order",
            instruction: "Use the order property to reverse the four-cube flight sequence.",
            skill: "Change Flexbox visual order without changing the HTML.",
            hint: "Give the first cube the highest order and the last cube the lowest.",
            count: 4,
            code: ".formation { display: flex; }\n.cube:nth-child(1) { order: 0; }\n.cube:nth-child(2) { order: 0; }\n.cube:nth-child(3) { order: 0; }\n.cube:nth-child(4) { order: 0; }",
            check: () => getComputedStyle(formation).display === "flex" &&
                getComputedStyle(cubes[0]).order === "4" &&
                getComputedStyle(cubes[1]).order === "3" &&
                getComputedStyle(cubes[2]).order === "2" &&
                getComputedStyle(cubes[3]).order === "1"
        },
        {
            title: "Level 14: Tom's U-Turn",
            instruction: "Point the formation left, add a 18px gap, and align cubes to the bottom.",
            skill: "Combine Flexbox direction, spacing, and cross-axis alignment.",
            hint: "Use row-reverse, gap: 18px, and align-items: flex-end.",
            count: 4,
            code: ".formation { display: flex; flex-direction: row; gap: 0; align-items: flex-start; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "flex" &&
                    style.flexDirection === "row-reverse" &&
                    style.gap === "18px" &&
                    style.alignItems === "flex-end";
            }
        },
        {
            title: "Level 15: Pantry Columns",
            instruction: "Fill a two-row grid down each column, with 10px row gaps and 20px column gaps.",
            skill: "Control automatic Grid placement and independent gaps.",
            hint: "Set grid-auto-flow to column and define two 48px rows.",
            count: 4,
            code: ".formation { display: grid; grid-template-rows: repeat(1, 48px); grid-auto-flow: row; gap: 0; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "grid" &&
                    style.gridTemplateRows.split(" ").length === 2 &&
                    style.gridAutoFlow === "column" &&
                    style.rowGap === "10px" &&
                    style.columnGap === "20px";
            }
        },
        {
            title: "Level 16: Dizzy Jerry",
            instruction: "Tilt every cube 45 degrees and soften them to 80% opacity.",
            skill: "Transform and fade elements with CSS.",
            hint: "Apply rotate(45deg) and opacity: 0.8 to .cube.",
            count: 4,
            code: ".cube { transform: rotate(0deg); opacity: 1; }",
            check: () => {
                const style = getComputedStyle(cubes[0]);
                const transform = new DOMMatrixReadOnly(style.transform);
                return Math.abs(transform.a - Math.SQRT1_2) < 0.001 &&
                    Math.abs(transform.b - Math.SQRT1_2) < 0.001 &&
                    style.opacity === "0.8" &&
                    [...cubes].every((cube) => getComputedStyle(cube).transform === style.transform);
            }
        },
        {
            title: "Level 17: Mouse-Hole Passage",
            instruction: "Build a two-column grid where the second cube spans both rows.",
            skill: "Place Grid items explicitly and span multiple tracks.",
            hint: "Set two columns, then give cube two grid-row: 1 / 3.",
            count: 3,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); }\n.cube:nth-child(2) { grid-row: auto; }",
            check: () => {
                const middle = getComputedStyle(cubes[1]);
                return getComputedStyle(formation).display === "grid" &&
                    getComputedStyle(formation).gridTemplateColumns.split(" ").length === 2 &&
                    middle.gridRowStart === "1" &&
                    middle.gridRowEnd === "3";
            }
        },
        {
            title: "Level 18: Cheese Parade",
            instruction: "Create a row of cubes with 24px between them and spread the row across the board.",
            skill: "Set a Flexbox gap and distribute items along the main axis.",
            hint: "Use justify-content: space-around and gap: 24px.",
            count: 4,
            code: ".formation { display: flex; justify-content: flex-start; gap: 0; }",
            check: () => {
                const style = getComputedStyle(formation);
                return style.display === "flex" &&
                    style.flexDirection === "row" &&
                    style.justifyContent === "space-around" &&
                    style.gap === "24px";
            }
        },
        {
            title: "Level 19: Cheese Corners",
            instruction: "Give each cube a different corner shape: round, cut, pill, and ticket.",
            skill: "Target individual elements with structural pseudo-classes.",
            hint: "In order, set border-radius to 50%, 0, 24px, and 0 16px.",
            count: 4,
            code: ".cube:nth-child(1) { border-radius: 0; }\n.cube:nth-child(2) { border-radius: 0; }\n.cube:nth-child(3) { border-radius: 0; }\n.cube:nth-child(4) { border-radius: 0; }",
            check: () => getComputedStyle(cubes[0]).borderRadius === "50%" &&
                getComputedStyle(cubes[1]).borderRadius === "0px" &&
                getComputedStyle(cubes[2]).borderRadius === "24px" &&
                getComputedStyle(cubes[3]).borderRadius === "0px 16px"
        },
        {
            title: "Level 20: The Ultimate Getaway",
            instruction: "Build a centered command deck with two cubes on top and a third cube spanning the row below.",
            skill: "Combine Grid tracks, spanning, spacing, and alignment.",
            hint: "Center both axes, set both gaps to 20px, and make the third cube span columns 1 / 3.",
            count: 3,
            code: ".formation { display: grid; grid-template-columns: repeat(1, 48px); gap: 0; justify-content: start; align-content: start; }\n.cube:nth-child(3) { grid-column: auto; }",
            check: () => {
                const style = getComputedStyle(formation);
                const command = getComputedStyle(cubes[2]);
                return style.display === "grid" &&
                    style.gridTemplateColumns.split(" ").length === 2 &&
                    style.columnGap === "20px" &&
                    style.rowGap === "20px" &&
                    style.justifyContent === "center" &&
                    style.alignContent === "center" &&
                    command.gridColumnStart === "1" &&
                    command.gridColumnEnd === "3";
            }
        }
];

const playerKey = document.body.dataset.playerKey || "guest";
const PROGRESS_STORAGE_KEY = `css-space-game-progress:${encodeURIComponent(playerKey)}`;

let currentLevel = 0;
let unlockedLevel = 0;
let attemptsForLevel = 0;
const completedLevels = new Set();

function saveProgress() {
    try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
            currentLevel,
            unlockedLevel,
            completedLevels: [...completedLevels]
        }));
    } catch (error) {
        console.warn("Could not save game progress.", error);
    }
}

function restoreProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY));

        if (!saved) return;

        if (Array.isArray(saved.completedLevels)) {
            saved.completedLevels.forEach((index) => {
                if (Number.isInteger(index) && index >= 0 && index < levels.length) {
                    completedLevels.add(index);
                }
            });
        }

        if (Number.isInteger(saved.unlockedLevel)) {
            unlockedLevel = Math.min(
                Math.max(saved.unlockedLevel, 0),
                levels.length - 1
            );
        }

        const highestCompleted = Math.max(-1, ...completedLevels);
        unlockedLevel = Math.min(
            Math.max(unlockedLevel, highestCompleted + 1),
            levels.length - 1
        );

        if (Number.isInteger(saved.currentLevel)) {
            currentLevel = Math.min(
                Math.max(saved.currentLevel, 0),
                unlockedLevel
            );
        }
    } catch (error) {
        console.warn("Could not restore saved game progress.", error);
    }
}

restoreProgress();
function renderProgress() {
    progressText.textContent =
        `Completed: ${completedLevels.size} / ${levels.length}`;

    levelList.innerHTML = "";

    levels.forEach((level, index) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        const isLocked = index > unlockedLevel;

        button.type = "button";
        button.dataset.levelIndex = String(index);
        button.disabled = isLocked;

        const levelName = level.title.replace(/^Level \d+: /, "");
        const marker = completedLevels.has(index)
            ? "✓"
            : isLocked
                ? "🔒"
                : "○";

        button.textContent = `${marker} ${index + 1}. ${levelName}`;

        if (index === currentLevel) {
            button.classList.add("current");
            button.setAttribute("aria-current", "step");
        }

        if (completedLevels.has(index)) {
            button.classList.add("completed");
        }

        item.appendChild(button);
        levelList.appendChild(item);
    });
}

function loadLevel() {
    const level = levels[currentLevel];
    attemptsForLevel = 0;
    renderProgress();
    saveProgress();
    document.body.dataset.level = String(currentLevel + 1);
    title.textContent = level.title;
    instruction.textContent = level.instruction;
    skillText.textContent = level.skill;
    editor.value = level.code;
    playerStyles.textContent = "";
    hintText.textContent = "";
    hintText.hidden = true;
    hintButton.textContent = "Show hint";
    feedback.textContent = "Change the CSS, then click Check level.";

    cubes.forEach((cube, index) => {
        cube.style.display = index < (level.count || 0) ? "block" : "none";
    });

    if (currentLevel === 0) {
        target.style.gridColumn = target.dataset.column;
        target.style.gridRow = target.dataset.row;
        ship.style.removeProperty("grid-column");
        ship.style.removeProperty("grid-row");
    }
}

function applyPlayerCss() {
    playerStyles.textContent = editor.value;
}
hintButton.addEventListener("click", () => {
    const openingHint = hintText.hidden;

    hintText.textContent = levels[currentLevel].hint;
    hintText.hidden = !openingHint;
    hintButton.textContent = openingHint ? "Hide hint" : "Show hint";
});

levelList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-level-index]");

    if (!button) return;

    const selectedLevel = Number(button.dataset.levelIndex);

    if (selectedLevel > unlockedLevel) return;

    currentLevel = selectedLevel;
    loadLevel();
});
document.querySelector("#apply-button").addEventListener("click", () => {
    applyPlayerCss();
    feedback.textContent = "CSS applied. Now check your level.";
});

document.querySelector("#check-button").addEventListener("click", async () => {
    applyPlayerCss();
    attemptsForLevel++;

    if (levels[currentLevel].check()) {
        completedLevels.add(currentLevel);
        unlockedLevel = Math.max(
            unlockedLevel,
            Math.min(currentLevel + 1, levels.length - 1)
        );
        renderProgress();
        saveProgress();

        let savedStars = null;
        let scoreSaveFailed = false;
        if (document.body.dataset.authenticated === "true") {
            const csrfToken = document.querySelector('meta[name="_csrf"]')?.content;
            const csrfHeader = document.querySelector('meta[name="_csrf_header"]')?.content;
            try {
                const response = await fetch("/api/progress/completion", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        [csrfHeader]: csrfToken
                    },
                    body: JSON.stringify({
                        levelNumber: currentLevel + 1,
                        attempts: attemptsForLevel
                    })
                });
                if (!response.ok) throw new Error("Could not save leaderboard score.");
                const result = await response.json();
                savedStars = result.stars;
            } catch (error) {
                console.warn(error);
                scoreSaveFailed = true;
            }
        }

        if (currentLevel < levels.length - 1) {
            currentLevel++;
            loadLevel();
            feedback.textContent = scoreSaveFailed
                ? "Level complete, but the leaderboard score could not be saved. Next level unlocked."
                : savedStars !== null
                    ? `Level complete! ${savedStars} stars saved. Next level unlocked.`
                    : document.body.dataset.guestMessage ||
                      "Level complete! Log in to save a leaderboard score. Next level unlocked.";
        } else {
            feedback.textContent = scoreSaveFailed
                ? `Mission complete! You finished all ${levels.length} levels, but the last score was not saved.`
                : `Mission complete! You finished all ${levels.length} levels.`;
        }
    } else {
        feedback.textContent = "Not quite. Try changing the CSS.";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.shiftKey && !event.altKey && event.code === "KeyU") {
        event.preventDefault();
        unlockedLevel = levels.length - 1;
        renderProgress();
        saveProgress();
        feedback.textContent = "Cheat activated! All levels are unlocked.";
    }
});
async function syncAccountProgress() {
    if (document.body.dataset.authenticated !== "true") return;

    try {
        const response = await fetch("/api/progress");
        if (!response.ok) throw new Error("Could not load account progress.");

        const result = await response.json();
        result.completedLevels.forEach((levelNumber) => {
            if (Number.isInteger(levelNumber) && levelNumber >= 1 && levelNumber <= levels.length) {
                completedLevels.add(levelNumber - 1);
            }
        });

        const highestCompleted = Math.max(-1, ...completedLevels);
        unlockedLevel = Math.min(Math.max(unlockedLevel, highestCompleted + 1), levels.length - 1);
        currentLevel = Math.min(currentLevel, unlockedLevel);
        renderProgress();
        saveProgress();
    } catch (error) {
        console.warn("Could not sync account progress.", error);
    }
}
loadLevel();

syncAccountProgress();
