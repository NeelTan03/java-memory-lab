
const levels = [
    {
        title: "Level 1: Your first variable",
        task: "Make an int called age that holds 5.",
        hint: "Try using int;",
        solved: (memory) => memory.variables.age?.value === "5",
    },
    {
        title: "Level 2: Your first object",
        task: "Make a Dog variable called a, holding a new Dog named Rex.",
        hint: 'Try using the word new;',
        solved: (memory) => memory.dogs[memory.variables.a?.pointsTo] === "Rex",
    },
    {
        title: "Level 3: Two names, one object",
        task: "Make a and b point to the same Dog. Then use b to rename it to Max, and watch a.",
        hint: 'Start with Dog a = new Dog("Rex"); then try Dog b = a; and then b.name = "Max";',
        solved: (memory) => {
            const { a, b } = memory.variables;
            return Boolean(a?.pointsTo) && a.pointsTo === b?.pointsTo && memory.dogs[a.pointsTo] === "Max";
        },
    },
    {
        title: "Level 4: Storing text",
        task: 'Make a String called name that holds "Rex".',
        hint: "It works like an int, but text goes inside double quotes.",
        solved: (memory) => memory.variables.name?.type === "String" && memory.variables.name.value === "Rex",
    },
    {
        title: "Level 5: Two separate dogs",
        task: 'Make a new Dog called a named "Rex", then another new Dog called b named "Max".',
        hint: "Every time you use the word new, you get a separate dog.",
        solved: (memory) => {
            const { a, b } = memory.variables;
            return memory.dogs[a?.pointsTo] === "Rex" && memory.dogs[b?.pointsTo] === "Max" && a.pointsTo !== b.pointsTo;
        },
    },
    {
        title: "Level 6: Changing a value",
        task: "Make an int called age that holds 5. Then change it to 6.",
        hint: "The second line starts with age, not int, because age already exists.",
        solved: (memory) => memory.variables.age?.value === "6" && /age\s*=\s*5/.test(lines.join(" ")),
    },
    {
        title: "Level 7: Copying an int",
        task: "Make an int x that holds 5. Make an int y that copies x. Then change x to 9, and watch y.",
        hint: "To copy x, put x after the equals sign instead of a number.",
        solved: (memory) => {
            const { x, y } = memory.variables;
            return x?.value === "9" && y?.value === "5" && /y\s*=\s*x/.test(lines.join(" "));
        },
    },
    {
        title: "Level 8: Pointing at nothing",
        task: 'Make a new Dog called a named "Rex". Then make a point to nothing.',
        hint: "The Java word for nothing is null.",
        solved: (memory) => {
            const { a } = memory.variables;
            return a?.type === "Dog" && a.pointsTo === null && Object.values(memory.dogs).includes("Rex");
        },
    },
];

let level = 0;
let lines = [];

const get = (id) => document.getElementById(id);


async function askJava(code) {
    const response = await fetch("/api/run?code=" + encodeURIComponent(code));
    const answer = await response.json();
    if (!response.ok) throw new Error(answer.error);
    return answer;
}


async function run(newLines) {
    const memory = await askJava(newLines.join("\n"));
    lines = newLines;
    draw(memory);
    showResult(memory);
}


function add(tag, attributes, text) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const key in attributes) element.setAttribute(key, attributes[key]);
    if (text !== undefined) element.textContent = text;
    get("drawing").append(element);
}

const shorten = (text, max) => (text.length > max ? text.slice(0, max - 1) + "…" : text);

function draw(memory) {
    const variables = Object.entries(memory.variables);
    const dogs = Object.entries(memory.dogs);
    const height = Math.max(400, 70 + 90 * Math.max(variables.length, dogs.length));
    get("drawing").replaceChildren();
    get("drawing").setAttribute("viewBox", `0 0 640 ${height}`);

    add("text", { x: 30, y: 32, class: "label" }, "Variables");
    add("text", { x: 390, y: 32, class: "label" }, "Objects");


    const dogY = {};
    dogs.forEach(([id, name], index) => {
        const y = 50 + index * 90;
        dogY[id] = y + 35;
        const used = variables.some(([, variable]) => variable.pointsTo === id);
        const extra = used ? "" : " unused";
        add("rect", { x: 390, y, width: 220, height: 70, rx: 14, class: "object" + extra });
        add("text", { x: 408, y: y + 26, class: "label" + extra }, "Dog");
        add("text", { x: 408, y: y + 52, class: "name" + extra }, `name = "${shorten(name, 9)}"`);
    });


    variables.forEach(([name, variable], index) => {
        const y = 50 + index * 90;
        add("text", { x: 30, y: y + 30, class: "name" }, shorten(name, 7));
        add("text", { x: 30, y: y + 52, class: "label" }, variable.type);
        add("rect", { x: 120, y, width: 110, height: 70, rx: 4, class: "variable" });

        if (variable.pointsTo) {
            const from = y + 35;
            const to = dogY[variable.pointsTo];
            add("circle", { cx: 175, cy: from, r: 6, class: "dot" });
            add("path", { d: `M175 ${from} C300 ${from} 300 ${to} 376 ${to}`, class: "arrow" });
            add("path", { d: `M388 ${to} l-14 -7 v14 z`, class: "dot" });
        } else {
            const text = variable.value ?? "null";
            add("text", { x: 175, y: y + 41, class: "name", "text-anchor": "middle" }, shorten(text, 9));
        }
    });

    if (variables.length === 0) {
        add("text", { x: 320, y: 200, class: "label", "text-anchor": "middle" }, "Memory is empty. Run a line to see it drawn.");
    }
}


function say(text, kind) {
    const row = document.createElement("div");
    row.textContent = text;
    row.className = kind;
    get("log").append(row);
    get("log").scrollTop = get("log").scrollHeight;
}

function showResult(memory) {
    const solved = levels[level].solved(memory);
    get("result").className = solved ? "solved" : "";
    get("result").textContent = solved ? "Solved!" : "Not solved yet. Keep going.";
    get("undo").disabled = lines.length === 0;
    if (solved && level < levels.length - 1) {
        get("result").textContent = "Solved! Pick the next level at the top.";
    }
}

async function attempt(newLines) {
    try {
        await run(newLines);
    } catch (error) {
        say(error.message, "error");
    }
}

function openLevel(number) {
    level = number;
    get("title").textContent = levels[level].title;
    get("task").textContent = levels[level].task;
    get("log").replaceChildren();
    get("levels").replaceChildren(...levels.map((_, index) => {
        const button = document.createElement("button");
        button.textContent = `Level ${index + 1}`;
        button.setAttribute("aria-current", index === level);
        button.onclick = () => openLevel(index);
        return button;
    }));
    attempt([]);
}


get("form").onsubmit = (event) => {
    event.preventDefault();
    const line = get("input").value.trim();
    if (!line) return;
    get("input").value = "";
    say("> " + line, "");
    attempt([...lines, line]);
};
get("undo").onclick = () => { say("Undid: " + lines.at(-1), "info"); attempt(lines.slice(0, -1)); };
get("reset").onclick = () => openLevel(level);
get("hint").onclick = () => say("Hint: " + levels[level].hint, "info");

const asked = Number(new URLSearchParams(location.search).get("level"));
openLevel(levels[asked - 1] ? asked - 1 : 0);