// 50 Practice Questions per Module (500 Total) + First 5 power the Learn Exercise!
export const PRACTICE_QUIZZES = {
  "m0": [
    {
      "id": "m0-pq-1",
      "prompt": "What command checks if Node.js is installed on your system?",
      "options": [
        "node -v",
        "npm start",
        "react -v",
        "vite --check"
      ],
      "correctIndex": 0,
      "hint": "Use the node CLI with the version flag."
    },
    {
      "id": "m0-pq-2",
      "prompt": "Which command creates a new React project using Vite?",
      "options": [
        "npx create-react-app",
        "node init react",
        "npm install vite-app",
        "npm create vite@latest"
      ],
      "correctIndex": 3,
      "hint": "Modern React docs recommend Vite's create command."
    },
    {
      "id": "m0-pq-3",
      "prompt": "What is the Virtual DOM in React?",
      "options": [
        "A browser SQL database",
        "A CSS preprocessor",
        "A lightweight JS copy of the real DOM",
        "A Node.js server"
      ],
      "correctIndex": 2,
      "hint": "React diffs a lightweight JS tree before touching the real DOM."
    },
    {
      "id": "m0-pq-4",
      "prompt": "React is primarily classified as a:",
      "options": [
        "Full Backend Framework",
        "JavaScript UI Library",
        "Database Engine",
        "CSS Framework"
      ],
      "correctIndex": 1,
      "hint": "React focuses specifically on building user interfaces."
    },
    {
      "id": "m0-pq-5",
      "prompt": "In an SPA (Single Page Application), how does navigation work?",
      "options": [
        "Components swap inside one HTML page without full reload",
        "Every click downloads a brand new HTML page from server",
        "Pages are stored as PDF files",
        "Browser restarts on each route"
      ],
      "correctIndex": 0,
      "hint": "SPA updates the DOM dynamically inside index.html."
    },
    {
      "id": "m0-pq-6",
      "prompt": "Which file is the main HTML shell in a Vite React project?",
      "options": [
        "App.jsx",
        "package.json",
        "vite.config.js",
        "index.html"
      ],
      "correctIndex": 3,
      "hint": "Vite serves index.html from the project root."
    },
    {
      "id": "m0-pq-7",
      "prompt": "Which file mounts the React root into the DOM in Vite?",
      "options": [
        "src/index.css",
        "package-lock.json",
        "src/main.jsx",
        "README.md"
      ],
      "correctIndex": 2,
      "hint": "main.jsx calls createRoot(document.getElementById('root'))."
    },
    {
      "id": "m0-pq-8",
      "prompt": "What does `npm run dev` do in a Vite React project?",
      "options": [
        "Deletes node_modules",
        "Starts the local development server with HMR",
        "Deploys to production",
        "Compiles Python scripts"
      ],
      "correctIndex": 1,
      "hint": "dev runs the Vite development server."
    },
    {
      "id": "m0-pq-9",
      "prompt": "What does `const city = user?.address?.city ?? 'Ahmedabad'` do if `user` is null?",
      "options": [
        "Returns 'Ahmedabad' safely without crashing",
        "Throws TypeError",
        "Returns null",
        "Returns undefined"
      ],
      "correctIndex": 0,
      "hint": "Optional chaining (?.) avoids crashes and ?? provides the fallback."
    },
    {
      "id": "m0-pq-10",
      "prompt": "What does `0 ?? 10` evaluate to in JavaScript?",
      "options": [
        "10",
        "false",
        "undefined",
        "0"
      ],
      "correctIndex": 3,
      "hint": "Nullish coalescing (??) only falls back on null or undefined."
    },
    {
      "id": "m0-pq-11",
      "prompt": "What does `0 || 10` evaluate to in JavaScript?",
      "options": [
        "0",
        "null",
        "10",
        "NaN"
      ],
      "correctIndex": 2,
      "hint": "Logical OR (||) treats 0 as falsy and returns the right side."
    },
    {
      "id": "m0-pq-12",
      "prompt": "Which array method transforms every item and returns a new array of the same length?",
      "options": [
        "filter()",
        "map()",
        "reduce()",
        "forEach()"
      ],
      "correctIndex": 1,
      "hint": "map() creates a new transformed array."
    },
    {
      "id": "m0-pq-13",
      "prompt": "Which array method keeps only elements that pass a condition?",
      "options": [
        "filter()",
        "map()",
        "push()",
        "splice()"
      ],
      "correctIndex": 0,
      "hint": "filter() returns a new array of matching items."
    },
    {
      "id": "m0-pq-14",
      "prompt": "Which array method combines all array items into a single value (like a sum)?",
      "options": [
        "map()",
        "slice()",
        "find()",
        "reduce()"
      ],
      "correctIndex": 3,
      "hint": "reduce() accumulates values into a single output."
    },
    {
      "id": "m0-pq-15",
      "prompt": "What does the spread operator `[...arr1, ...arr2]` do?",
      "options": [
        "Deletes duplicates automatically",
        "Sorts both arrays",
        "Merges elements into a new array without mutating originals",
        "Converts arrays to strings"
      ],
      "correctIndex": 2,
      "hint": "Spread (...) creates a shallow copy."
    },
    {
      "id": "m0-pq-16",
      "prompt": "How do you destructure `name` and `age` from `const user = { name: 'Riya', age: 21 }`?",
      "options": [
        "const [name, age] = user;",
        "const { name, age } = user;",
        "const user = { name, age };",
        "destructure(user)"
      ],
      "correctIndex": 1,
      "hint": "Object destructuring uses curly braces {}."
    },
    {
      "id": "m0-pq-17",
      "prompt": "How do you import a default export `Header` from `./Header.jsx`?",
      "options": [
        "import Header from './Header.jsx'",
        "import { Header } from './Header.jsx'",
        "require('./Header.jsx')",
        "include Header"
      ],
      "correctIndex": 0,
      "hint": "Default exports are imported without curly braces."
    },
    {
      "id": "m0-pq-18",
      "prompt": "How do you import a named export `add` from `./math.js`?",
      "options": [
        "import add from './math.js'",
        "import * from './math.js'",
        "use add from './math.js'",
        "import { add } from './math.js'"
      ],
      "correctIndex": 3,
      "hint": "Named exports must be wrapped in curly braces {}."
    },
    {
      "id": "m0-pq-19",
      "prompt": "Which keyword pauses inside an `async` function until a Promise resolves?",
      "options": [
        "defer",
        "yield",
        "await",
        "wait"
      ],
      "correctIndex": 2,
      "hint": "await can only be used inside an async function (or top-level module)."
    },
    {
      "id": "m0-pq-20",
      "prompt": "How should errors be caught when using `async/await` with `fetch()`?",
      "options": [
        "if (error) ...",
        "try { ... } catch (err) { ... }",
        "fetch.error()",
        "window.catch()"
      ],
      "correctIndex": 1,
      "hint": "Wrap awaited calls in a try...catch block."
    },
    {
      "id": "m0-pq-21",
      "prompt": "What does `fetch(url)` return?",
      "options": [
        "A Promise that resolves to a Response object",
        "Raw JSON string immediately",
        "An HTML DOM element",
        "A synchronous array"
      ],
      "correctIndex": 0,
      "hint": "Call await res.json() on the resolved Response."
    },
    {
      "id": "m0-pq-22",
      "prompt": "Why is Declarative UI easier to maintain than Imperative DOM manipulation?",
      "options": [
        "You manually call document.getElementById for every change",
        "It disables CSS",
        "It runs without JavaScript",
        "You describe WHAT the UI should look like for a given state"
      ],
      "correctIndex": 3,
      "hint": "React handles DOM updates automatically from state."
    },
    {
      "id": "m0-pq-23",
      "prompt": "What is `package.json` used for?",
      "options": [
        "Storing user passwords",
        "Rendering JSX components",
        "Tracking project dependencies, scripts, and metadata",
        "Styling HTML buttons"
      ],
      "correctIndex": 2,
      "hint": "npm reads package.json to install packages and run scripts."
    },
    {
      "id": "m0-pq-24",
      "prompt": "What is the Rest parameter syntax in a function `function sum(...nums)`?",
      "options": [
        "Spreads an object into CSS",
        "Collects remaining arguments into an array",
        "Deletes extra parameters",
        "Creates a Promise"
      ],
      "correctIndex": 1,
      "hint": "Rest (...) gathers multiple arguments into one array."
    },
    {
      "id": "m0-pq-25",
      "prompt": "Which arrow function implicitly returns `a + b`?",
      "options": [
        "const add = (a, b) => a + b;",
        "const add = (a, b) => { a + b };",
        "const add = (a, b) -> a + b;",
        "function => (a + b)"
      ],
      "correctIndex": 0,
      "hint": "Omitting curly braces {} gives an implicit return."
    },
    {
      "id": "m0-pq-26",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: What command checks if Node.js is installed on your system?",
      "options": [
        "npm start",
        "react -v",
        "node -v",
        "vite --check"
      ],
      "correctIndex": 2,
      "hint": "Use the node CLI with the version flag."
    },
    {
      "id": "m0-pq-27",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: Which command creates a new React project using Vite?",
      "options": [
        "npx create-react-app",
        "node init react",
        "npm install vite-app",
        "npm create vite@latest"
      ],
      "correctIndex": 3,
      "hint": "Modern React docs recommend Vite's create command."
    },
    {
      "id": "m0-pq-28",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: What is the Virtual DOM in React?",
      "options": [
        "A lightweight JS copy of the real DOM",
        "A browser SQL database",
        "A CSS preprocessor",
        "A Node.js server"
      ],
      "correctIndex": 0,
      "hint": "React diffs a lightweight JS tree before touching the real DOM."
    },
    {
      "id": "m0-pq-29",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, React is primarily classified as a:",
      "options": [
        "Full Backend Framework",
        "JavaScript UI Library",
        "Database Engine",
        "CSS Framework"
      ],
      "correctIndex": 1,
      "hint": "React focuses specifically on building user interfaces."
    },
    {
      "id": "m0-pq-30",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: In an SPA (Single Page Application), how does navigation work?",
      "options": [
        "Every click downloads a brand new HTML page from server",
        "Pages are stored as PDF files",
        "Components swap inside one HTML page without full reload",
        "Browser restarts on each route"
      ],
      "correctIndex": 2,
      "hint": "SPA updates the DOM dynamically inside index.html."
    },
    {
      "id": "m0-pq-31",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: Which file is the main HTML shell in a Vite React project?",
      "options": [
        "App.jsx",
        "package.json",
        "vite.config.js",
        "index.html"
      ],
      "correctIndex": 3,
      "hint": "Vite serves index.html from the project root."
    },
    {
      "id": "m0-pq-32",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: Which file mounts the React root into the DOM in Vite?",
      "options": [
        "src/main.jsx",
        "src/index.css",
        "package-lock.json",
        "README.md"
      ],
      "correctIndex": 0,
      "hint": "main.jsx calls createRoot(document.getElementById('root'))."
    },
    {
      "id": "m0-pq-33",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, What does `npm run dev` do in a Vite React project?",
      "options": [
        "Deletes node_modules",
        "Starts the local development server with HMR",
        "Deploys to production",
        "Compiles Python scripts"
      ],
      "correctIndex": 1,
      "hint": "dev runs the Vite development server."
    },
    {
      "id": "m0-pq-34",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: What does `const city = user?.address?.city ?? 'Ahmedabad'` do if `user` is null?",
      "options": [
        "Throws TypeError",
        "Returns null",
        "Returns 'Ahmedabad' safely without crashing",
        "Returns undefined"
      ],
      "correctIndex": 2,
      "hint": "Optional chaining (?.) avoids crashes and ?? provides the fallback."
    },
    {
      "id": "m0-pq-35",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: What does `0 ?? 10` evaluate to in JavaScript?",
      "options": [
        "10",
        "false",
        "undefined",
        "0"
      ],
      "correctIndex": 3,
      "hint": "Nullish coalescing (??) only falls back on null or undefined."
    },
    {
      "id": "m0-pq-36",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: What does `0 || 10` evaluate to in JavaScript?",
      "options": [
        "10",
        "0",
        "null",
        "NaN"
      ],
      "correctIndex": 0,
      "hint": "Logical OR (||) treats 0 as falsy and returns the right side."
    },
    {
      "id": "m0-pq-37",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, Which array method transforms every item and returns a new array of the same length?",
      "options": [
        "filter()",
        "map()",
        "reduce()",
        "forEach()"
      ],
      "correctIndex": 1,
      "hint": "map() creates a new transformed array."
    },
    {
      "id": "m0-pq-38",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: Which array method keeps only elements that pass a condition?",
      "options": [
        "map()",
        "push()",
        "filter()",
        "splice()"
      ],
      "correctIndex": 2,
      "hint": "filter() returns a new array of matching items."
    },
    {
      "id": "m0-pq-39",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: Which array method combines all array items into a single value (like a sum)?",
      "options": [
        "map()",
        "slice()",
        "find()",
        "reduce()"
      ],
      "correctIndex": 3,
      "hint": "reduce() accumulates values into a single output."
    },
    {
      "id": "m0-pq-40",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: What does the spread operator `[...arr1, ...arr2]` do?",
      "options": [
        "Merges elements into a new array without mutating originals",
        "Deletes duplicates automatically",
        "Sorts both arrays",
        "Converts arrays to strings"
      ],
      "correctIndex": 0,
      "hint": "Spread (...) creates a shallow copy."
    },
    {
      "id": "m0-pq-41",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, How do you destructure `name` and `age` from `const user = { name: 'Riya', age: 21 }`?",
      "options": [
        "const [name, age] = user;",
        "const { name, age } = user;",
        "const user = { name, age };",
        "destructure(user)"
      ],
      "correctIndex": 1,
      "hint": "Object destructuring uses curly braces {}."
    },
    {
      "id": "m0-pq-42",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: How do you import a default export `Header` from `./Header.jsx`?",
      "options": [
        "import { Header } from './Header.jsx'",
        "require('./Header.jsx')",
        "import Header from './Header.jsx'",
        "include Header"
      ],
      "correctIndex": 2,
      "hint": "Default exports are imported without curly braces."
    },
    {
      "id": "m0-pq-43",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: How do you import a named export `add` from `./math.js`?",
      "options": [
        "import add from './math.js'",
        "import * from './math.js'",
        "use add from './math.js'",
        "import { add } from './math.js'"
      ],
      "correctIndex": 3,
      "hint": "Named exports must be wrapped in curly braces {}."
    },
    {
      "id": "m0-pq-44",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: Which keyword pauses inside an `async` function until a Promise resolves?",
      "options": [
        "await",
        "defer",
        "yield",
        "wait"
      ],
      "correctIndex": 0,
      "hint": "await can only be used inside an async function (or top-level module)."
    },
    {
      "id": "m0-pq-45",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, How should errors be caught when using `async/await` with `fetch()`?",
      "options": [
        "if (error) ...",
        "try { ... } catch (err) { ... }",
        "fetch.error()",
        "window.catch()"
      ],
      "correctIndex": 1,
      "hint": "Wrap awaited calls in a try...catch block."
    },
    {
      "id": "m0-pq-46",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: What does `fetch(url)` return?",
      "options": [
        "Raw JSON string immediately",
        "An HTML DOM element",
        "A Promise that resolves to a Response object",
        "A synchronous array"
      ],
      "correctIndex": 2,
      "hint": "Call await res.json() on the resolved Response."
    },
    {
      "id": "m0-pq-47",
      "prompt": "[Quick Check — Getting Started & ES6+] Verify your understanding: Why is Declarative UI easier to maintain than Imperative DOM manipulation?",
      "options": [
        "You manually call document.getElementById for every change",
        "It disables CSS",
        "It runs without JavaScript",
        "You describe WHAT the UI should look like for a given state"
      ],
      "correctIndex": 3,
      "hint": "React handles DOM updates automatically from state."
    },
    {
      "id": "m0-pq-48",
      "prompt": "[Code Review — Getting Started & ES6+] Which statement is TRUE regarding: What is `package.json` used for?",
      "options": [
        "Tracking project dependencies, scripts, and metadata",
        "Storing user passwords",
        "Rendering JSX components",
        "Styling HTML buttons"
      ],
      "correctIndex": 0,
      "hint": "npm reads package.json to install packages and run scripts."
    },
    {
      "id": "m0-pq-49",
      "prompt": "[Real-World Debug — Getting Started & ES6+] During a project build, What is the Rest parameter syntax in a function `function sum(...nums)`?",
      "options": [
        "Spreads an object into CSS",
        "Collects remaining arguments into an array",
        "Deletes extra parameters",
        "Creates a Promise"
      ],
      "correctIndex": 1,
      "hint": "Rest (...) gathers multiple arguments into one array."
    },
    {
      "id": "m0-pq-50",
      "prompt": "[Best Practice — Getting Started & ES6+] Choose the right answer: Which arrow function implicitly returns `a + b`?",
      "options": [
        "const add = (a, b) => { a + b };",
        "const add = (a, b) -> a + b;",
        "const add = (a, b) => a + b;",
        "function => (a + b)"
      ],
      "correctIndex": 2,
      "hint": "Omitting curly braces {} gives an implicit return."
    }
  ],
  "m1": [
    {
      "id": "m1-pq-1",
      "prompt": "What does JSX stand for?",
      "options": [
        "Java Syntax Extension",
        "JavaScript XML",
        "JSON XML",
        "JavaScript Extra"
      ],
      "correctIndex": 1,
      "hint": "JSX lets you write XML/HTML-like syntax inside JavaScript."
    },
    {
      "id": "m1-pq-2",
      "prompt": "Which attribute replaces HTML's `class` in JSX?",
      "options": [
        "className",
        "cssClass",
        "styleClass",
        "htmlClass"
      ],
      "correctIndex": 0,
      "hint": "class is a reserved keyword in JavaScript."
    },
    {
      "id": "m1-pq-3",
      "prompt": "Which attribute replaces HTML's `for` on a `<label>` in JSX?",
      "options": [
        "forInput",
        "labelFor",
        "targetFor",
        "htmlFor"
      ],
      "correctIndex": 3,
      "hint": "for is a reserved loop keyword in JavaScript."
    },
    {
      "id": "m1-pq-4",
      "prompt": "How do you embed a JavaScript expression inside JSX?",
      "options": [
        "Inside double quotes \" \"",
        "Inside <% %>",
        "Inside single curly braces { }",
        "Inside [[ ]]"
      ],
      "correctIndex": 2,
      "hint": "Curly braces {} switch JSX into JavaScript expression mode."
    },
    {
      "id": "m1-pq-5",
      "prompt": "What is the correct syntax for inline styles in JSX?",
      "options": [
        "style='color: teal; font-size: 16px'",
        "style={{ color: 'teal', fontSize: '16px' }}",
        "style={color: teal}",
        "css={{ color: 'teal' }}"
      ],
      "correctIndex": 1,
      "hint": "Pass a JavaScript object with camelCase CSS property names."
    },
    {
      "id": "m1-pq-6",
      "prompt": "What is a React Fragment shorthand?",
      "options": [
        "<> ... </>",
        "<frag> ... </frag>",
        "<div> ... </div>",
        "<empty> ... </empty>"
      ],
      "correctIndex": 0,
      "hint": "Empty angle brackets group siblings without adding DOM nodes."
    },
    {
      "id": "m1-pq-7",
      "prompt": "Why must a React component return a single root element?",
      "options": [
        "HTML only allows one div per page",
        "Browsers block two elements",
        "Vite deletes the second tag",
        "JSX compiles to one React.createElement() return value"
      ],
      "correctIndex": 3,
      "hint": "A JavaScript function can only return one value."
    },
    {
      "id": "m1-pq-8",
      "prompt": "How must void tags like `<img>` and `<input>` be written in JSX?",
      "options": [
        "Left open: <img>",
        "With end tags only: </img>",
        "Self-closed: <img /> and <input />",
        "In uppercase: <IMG>"
      ],
      "correctIndex": 2,
      "hint": "JSX requires every tag to be explicitly closed."
    },
    {
      "id": "m1-pq-9",
      "prompt": "How do you write a comment inside JSX markup?",
      "options": [
        "<!-- comment -->",
        "{/* comment */}",
        "// comment directly in JSX",
        "# comment"
      ],
      "correctIndex": 1,
      "hint": "Wrap a JS block comment inside curly braces {}."
    },
    {
      "id": "m1-pq-10",
      "prompt": "What does Babel compile JSX into behind the scenes?",
      "options": [
        "React.createElement() / jsx() function calls",
        "Raw SQL queries",
        "PHP templates",
        "Binary machine code"
      ],
      "correctIndex": 0,
      "hint": "JSX is syntactic sugar for React element creation calls."
    },
    {
      "id": "m1-pq-11",
      "prompt": "Which event attribute casing is valid in JSX?",
      "options": [
        "onclick",
        "ONCLICK",
        "on-click",
        "onClick"
      ],
      "correctIndex": 3,
      "hint": "JSX uses camelCase for event handlers and attributes."
    },
    {
      "id": "m1-pq-12",
      "prompt": "Which attribute replaces HTML's `tabindex` in JSX?",
      "options": [
        "tab-index",
        "indexTab",
        "tabIndex",
        "focusIndex"
      ],
      "correctIndex": 2,
      "hint": "Multi-word HTML attributes become camelCase in JSX."
    },
    {
      "id": "m1-pq-13",
      "prompt": "Which attribute replaces HTML's `readonly` in JSX?",
      "options": [
        "readonly",
        "readOnly",
        "isReadOnly",
        "noEdit"
      ],
      "correctIndex": 1,
      "hint": "CamelCase: readOnly."
    },
    {
      "id": "m1-pq-14",
      "prompt": "Can you place an `if (...)` statement directly inside JSX `{ }`?",
      "options": [
        "No, only expressions like ternary (? :) or && are allowed",
        "Yes, any JS statement works",
        "Only inside <div>",
        "Only in class components"
      ],
      "correctIndex": 0,
      "hint": "Curly braces in JSX accept expressions, not statements."
    },
    {
      "id": "m1-pq-15",
      "prompt": "What happens if you try to render a plain JS object `{ { a: 1 } }` directly in JSX?",
      "options": [
        "React prints a formatted table",
        "React converts it to JSON automatically",
        "Nothing happens",
        "React throws an error: Objects are not valid as a React child"
      ],
      "correctIndex": 3,
      "hint": "Render specific properties like `{obj.a}` instead."
    },
    {
      "id": "m1-pq-16",
      "prompt": "How do you dynamically set an image `src` from a variable `imgUrl`?",
      "options": [
        "<img src='imgUrl' />",
        "<img src={{imgUrl}} />",
        "<img src={imgUrl} alt='demo' />",
        "<img src=$imgUrl />"
      ],
      "correctIndex": 2,
      "hint": "Use curly braces without quotes around the variable."
    },
    {
      "id": "m1-pq-17",
      "prompt": "What does `{true}` or `{false}` render inside JSX?",
      "options": [
        "The word 'true' or 'false'",
        "Nothing (booleans are ignored)",
        "A checkbox",
        "An error"
      ],
      "correctIndex": 1,
      "hint": "React ignores boolean, null, and undefined children."
    },
    {
      "id": "m1-pq-18",
      "prompt": "Which is valid JSX for rendering an array `['A', 'B']`?",
      "options": [
        "{items.map(x => <span key={x}>{x}</span>)}",
        "{for (let x of items) <span>x</span>}",
        "{items.forEach(x => <span>{x}</span>)}",
        "<array>{items}</array>"
      ],
      "correctIndex": 0,
      "hint": "Use map() because it returns a new array of JSX elements."
    },
    {
      "id": "m1-pq-19",
      "prompt": "When do you need `<React.Fragment key={id}>` instead of `<>`?",
      "options": [
        "Never",
        "When adding CSS classes",
        "Only in React 16",
        "When you need to attach a `key` prop inside a list"
      ],
      "correctIndex": 3,
      "hint": "The shorthand <> cannot accept attributes like key."
    },
    {
      "id": "m1-pq-20",
      "prompt": "How do you conditionally apply a CSS class in JSX?",
      "options": [
        "class={if (isActive) 'active'}",
        "className='btn' + if(isActive)",
        "className={isActive ? 'btn active' : 'btn'}",
        "activeClass={isActive}"
      ],
      "correctIndex": 2,
      "hint": "Use a ternary or template literal inside className={...}."
    },
    {
      "id": "m1-pq-21",
      "prompt": "What does `2 + 3` inside `<p>{2 + 3}</p>` render?",
      "options": [
        "2 + 3",
        "5",
        "{5}",
        "NaN"
      ],
      "correctIndex": 1,
      "hint": "Expressions inside {} are evaluated before rendering."
    },
    {
      "id": "m1-pq-22",
      "prompt": "Which is a common JSX mistake?",
      "options": [
        "Writing `onclick` lowercase instead of `onClick`",
        "Using Fragments",
        "Using camelCase `fontSize`",
        "Self-closing `<br />`"
      ],
      "correctIndex": 0,
      "hint": "Lowercase onclick is ignored or warns in React."
    },
    {
      "id": "m1-pq-23",
      "prompt": "Can you store JSX inside a normal JavaScript variable?",
      "options": [
        "No, JSX only works inside return",
        "Only with var",
        "Only in HTML files",
        "Yes: const heading = <h1>Hi</h1>;"
      ],
      "correctIndex": 3,
      "hint": "JSX evaluates to a regular JS object."
    },
    {
      "id": "m1-pq-24",
      "prompt": "What does `style={{ backgroundColor: '#0D6E5C' }}` set?",
      "options": [
        "A global stylesheet",
        "A className",
        "Inline CSS background-color",
        "An HTML id"
      ],
      "correctIndex": 2,
      "hint": "Hyphenated CSS properties become camelCase in JS style objects."
    },
    {
      "id": "m1-pq-25",
      "prompt": "Why is JSX safer against XSS attacks by default?",
      "options": [
        "JSX disables JavaScript",
        "React escapes embedded values before rendering to the DOM",
        "JSX blocks all strings",
        "JSX encrypts HTML"
      ],
      "correctIndex": 1,
      "hint": "Embedded strings are escaped automatically."
    },
    {
      "id": "m1-pq-26",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: What does JSX stand for?",
      "options": [
        "Java Syntax Extension",
        "JSON XML",
        "JavaScript XML",
        "JavaScript Extra"
      ],
      "correctIndex": 2,
      "hint": "JSX lets you write XML/HTML-like syntax inside JavaScript."
    },
    {
      "id": "m1-pq-27",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: Which attribute replaces HTML's `class` in JSX?",
      "options": [
        "cssClass",
        "styleClass",
        "htmlClass",
        "className"
      ],
      "correctIndex": 3,
      "hint": "class is a reserved keyword in JavaScript."
    },
    {
      "id": "m1-pq-28",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: Which attribute replaces HTML's `for` on a `<label>` in JSX?",
      "options": [
        "htmlFor",
        "forInput",
        "labelFor",
        "targetFor"
      ],
      "correctIndex": 0,
      "hint": "for is a reserved loop keyword in JavaScript."
    },
    {
      "id": "m1-pq-29",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, How do you embed a JavaScript expression inside JSX?",
      "options": [
        "Inside double quotes \" \"",
        "Inside single curly braces { }",
        "Inside <% %>",
        "Inside [[ ]]"
      ],
      "correctIndex": 1,
      "hint": "Curly braces {} switch JSX into JavaScript expression mode."
    },
    {
      "id": "m1-pq-30",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: What is the correct syntax for inline styles in JSX?",
      "options": [
        "style='color: teal; font-size: 16px'",
        "style={color: teal}",
        "style={{ color: 'teal', fontSize: '16px' }}",
        "css={{ color: 'teal' }}"
      ],
      "correctIndex": 2,
      "hint": "Pass a JavaScript object with camelCase CSS property names."
    },
    {
      "id": "m1-pq-31",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: What is a React Fragment shorthand?",
      "options": [
        "<frag> ... </frag>",
        "<div> ... </div>",
        "<empty> ... </empty>",
        "<> ... </>"
      ],
      "correctIndex": 3,
      "hint": "Empty angle brackets group siblings without adding DOM nodes."
    },
    {
      "id": "m1-pq-32",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: Why must a React component return a single root element?",
      "options": [
        "JSX compiles to one React.createElement() return value",
        "HTML only allows one div per page",
        "Browsers block two elements",
        "Vite deletes the second tag"
      ],
      "correctIndex": 0,
      "hint": "A JavaScript function can only return one value."
    },
    {
      "id": "m1-pq-33",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, How must void tags like `<img>` and `<input>` be written in JSX?",
      "options": [
        "Left open: <img>",
        "Self-closed: <img /> and <input />",
        "With end tags only: </img>",
        "In uppercase: <IMG>"
      ],
      "correctIndex": 1,
      "hint": "JSX requires every tag to be explicitly closed."
    },
    {
      "id": "m1-pq-34",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: How do you write a comment inside JSX markup?",
      "options": [
        "<!-- comment -->",
        "// comment directly in JSX",
        "{/* comment */}",
        "# comment"
      ],
      "correctIndex": 2,
      "hint": "Wrap a JS block comment inside curly braces {}."
    },
    {
      "id": "m1-pq-35",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: What does Babel compile JSX into behind the scenes?",
      "options": [
        "Raw SQL queries",
        "PHP templates",
        "Binary machine code",
        "React.createElement() / jsx() function calls"
      ],
      "correctIndex": 3,
      "hint": "JSX is syntactic sugar for React element creation calls."
    },
    {
      "id": "m1-pq-36",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: Which event attribute casing is valid in JSX?",
      "options": [
        "onClick",
        "onclick",
        "ONCLICK",
        "on-click"
      ],
      "correctIndex": 0,
      "hint": "JSX uses camelCase for event handlers and attributes."
    },
    {
      "id": "m1-pq-37",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, Which attribute replaces HTML's `tabindex` in JSX?",
      "options": [
        "tab-index",
        "tabIndex",
        "indexTab",
        "focusIndex"
      ],
      "correctIndex": 1,
      "hint": "Multi-word HTML attributes become camelCase in JSX."
    },
    {
      "id": "m1-pq-38",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: Which attribute replaces HTML's `readonly` in JSX?",
      "options": [
        "readonly",
        "isReadOnly",
        "readOnly",
        "noEdit"
      ],
      "correctIndex": 2,
      "hint": "CamelCase: readOnly."
    },
    {
      "id": "m1-pq-39",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: Can you place an `if (...)` statement directly inside JSX `{ }`?",
      "options": [
        "Yes, any JS statement works",
        "Only inside <div>",
        "Only in class components",
        "No, only expressions like ternary (? :) or && are allowed"
      ],
      "correctIndex": 3,
      "hint": "Curly braces in JSX accept expressions, not statements."
    },
    {
      "id": "m1-pq-40",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: What happens if you try to render a plain JS object `{ { a: 1 } }` directly in JSX?",
      "options": [
        "React throws an error: Objects are not valid as a React child",
        "React prints a formatted table",
        "React converts it to JSON automatically",
        "Nothing happens"
      ],
      "correctIndex": 0,
      "hint": "Render specific properties like `{obj.a}` instead."
    },
    {
      "id": "m1-pq-41",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, How do you dynamically set an image `src` from a variable `imgUrl`?",
      "options": [
        "<img src='imgUrl' />",
        "<img src={imgUrl} alt='demo' />",
        "<img src={{imgUrl}} />",
        "<img src=$imgUrl />"
      ],
      "correctIndex": 1,
      "hint": "Use curly braces without quotes around the variable."
    },
    {
      "id": "m1-pq-42",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: What does `{true}` or `{false}` render inside JSX?",
      "options": [
        "The word 'true' or 'false'",
        "A checkbox",
        "Nothing (booleans are ignored)",
        "An error"
      ],
      "correctIndex": 2,
      "hint": "React ignores boolean, null, and undefined children."
    },
    {
      "id": "m1-pq-43",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: Which is valid JSX for rendering an array `['A', 'B']`?",
      "options": [
        "{for (let x of items) <span>x</span>}",
        "{items.forEach(x => <span>{x}</span>)}",
        "<array>{items}</array>",
        "{items.map(x => <span key={x}>{x}</span>)}"
      ],
      "correctIndex": 3,
      "hint": "Use map() because it returns a new array of JSX elements."
    },
    {
      "id": "m1-pq-44",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: When do you need `<React.Fragment key={id}>` instead of `<>`?",
      "options": [
        "When you need to attach a `key` prop inside a list",
        "Never",
        "When adding CSS classes",
        "Only in React 16"
      ],
      "correctIndex": 0,
      "hint": "The shorthand <> cannot accept attributes like key."
    },
    {
      "id": "m1-pq-45",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, How do you conditionally apply a CSS class in JSX?",
      "options": [
        "class={if (isActive) 'active'}",
        "className={isActive ? 'btn active' : 'btn'}",
        "className='btn' + if(isActive)",
        "activeClass={isActive}"
      ],
      "correctIndex": 1,
      "hint": "Use a ternary or template literal inside className={...}."
    },
    {
      "id": "m1-pq-46",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: What does `2 + 3` inside `<p>{2 + 3}</p>` render?",
      "options": [
        "2 + 3",
        "{5}",
        "5",
        "NaN"
      ],
      "correctIndex": 2,
      "hint": "Expressions inside {} are evaluated before rendering."
    },
    {
      "id": "m1-pq-47",
      "prompt": "[Quick Check — JSX Fundamentals] Verify your understanding: Which is a common JSX mistake?",
      "options": [
        "Using Fragments",
        "Using camelCase `fontSize`",
        "Self-closing `<br />`",
        "Writing `onclick` lowercase instead of `onClick`"
      ],
      "correctIndex": 3,
      "hint": "Lowercase onclick is ignored or warns in React."
    },
    {
      "id": "m1-pq-48",
      "prompt": "[Code Review — JSX Fundamentals] Which statement is TRUE regarding: Can you store JSX inside a normal JavaScript variable?",
      "options": [
        "Yes: const heading = <h1>Hi</h1>;",
        "No, JSX only works inside return",
        "Only with var",
        "Only in HTML files"
      ],
      "correctIndex": 0,
      "hint": "JSX evaluates to a regular JS object."
    },
    {
      "id": "m1-pq-49",
      "prompt": "[Real-World Debug — JSX Fundamentals] During a project build, What does `style={{ backgroundColor: '#0D6E5C' }}` set?",
      "options": [
        "A global stylesheet",
        "Inline CSS background-color",
        "A className",
        "An HTML id"
      ],
      "correctIndex": 1,
      "hint": "Hyphenated CSS properties become camelCase in JS style objects."
    },
    {
      "id": "m1-pq-50",
      "prompt": "[Best Practice — JSX Fundamentals] Choose the right answer: Why is JSX safer against XSS attacks by default?",
      "options": [
        "JSX disables JavaScript",
        "JSX blocks all strings",
        "React escapes embedded values before rendering to the DOM",
        "JSX encrypts HTML"
      ],
      "correctIndex": 2,
      "hint": "Embedded strings are escaped automatically."
    }
  ],
  "m2": [
    {
      "id": "m2-pq-1",
      "prompt": "How must every custom React component name start?",
      "options": [
        "With a lowercase letter",
        "With an underscore _",
        "With an Uppercase letter (PascalCase)",
        "With a number"
      ],
      "correctIndex": 2,
      "hint": "React treats lowercase tags as built-in HTML elements."
    },
    {
      "id": "m2-pq-2",
      "prompt": "What are `props` in React?",
      "options": [
        "Internal mutable component memory",
        "Read-only inputs passed from parent to child component",
        "Browser cookies",
        "CSS variables"
      ],
      "correctIndex": 1,
      "hint": "Props are like function parameters passed down the tree."
    },
    {
      "id": "m2-pq-3",
      "prompt": "Can a child component directly modify `props.title = 'New'`?",
      "options": [
        "No, props are strictly read-only (immutable)",
        "Yes, anytime",
        "Only in functional components",
        "Only if title is a string"
      ],
      "correctIndex": 0,
      "hint": "Never mutate props directly."
    },
    {
      "id": "m2-pq-4",
      "prompt": "What is the special prop used to pass nested JSX between opening and closing tags?",
      "options": [
        "innerHTML",
        "content",
        "slot",
        "children"
      ],
      "correctIndex": 3,
      "hint": "Everything between <Card>...</Card> arrives as props.children."
    },
    {
      "id": "m2-pq-5",
      "prompt": "How do you set a default prop value in a modern functional component?",
      "options": [
        "Card.setDefault('role', 'Student')",
        "default props.role = 'Student'",
        "function Card({ role = 'Student' })",
        "useDefault('Student')"
      ],
      "correctIndex": 2,
      "hint": "Use standard ES6 default parameter syntax while destructuring."
    },
    {
      "id": "m2-pq-6",
      "prompt": "What is One-Way Data Flow in React?",
      "options": [
        "Child components edit parent variables directly",
        "Data flows top-down from parent to child via props",
        "Data flows randomly",
        "Props flow from CSS to JS"
      ],
      "correctIndex": 1,
      "hint": "Parent passes data down; child notifies parent via callback props."
    },
    {
      "id": "m2-pq-7",
      "prompt": "How can a child component send data back up to its parent?",
      "options": [
        "By calling a callback function passed down as a prop",
        "By mutating props directly",
        "By reading parent state globally",
        "By reloading the page"
      ],
      "correctIndex": 0,
      "hint": "Example: parent passes onSelect={handleSelect}."
    },
    {
      "id": "m2-pq-8",
      "prompt": "What is Prop Drilling?",
      "options": [
        "Deleting unused props",
        "Validating props with PropTypes",
        "Destructuring props",
        "Passing props through many intermediate components that don't use them"
      ],
      "correctIndex": 3,
      "hint": "Prop drilling happens in deeply nested component trees."
    },
    {
      "id": "m2-pq-9",
      "prompt": "Which data types can be passed as props in React?",
      "options": [
        "Only strings and numbers",
        "Only JSON strings",
        "Strings, numbers, booleans, arrays, objects, functions, and JSX",
        "Only primitive values"
      ],
      "correctIndex": 2,
      "hint": "Any valid JavaScript value can be passed as a prop."
    },
    {
      "id": "m2-pq-10",
      "prompt": "How do you pass a boolean prop `isVerified` as `true` in shorthand?",
      "options": [
        "<Badge isVerified='false' />",
        "<Badge isVerified />",
        "<Badge !isVerified />",
        "<Badge isVerified={} />"
      ],
      "correctIndex": 1,
      "hint": "Omitting the value defaults a prop to true."
    },
    {
      "id": "m2-pq-11",
      "prompt": "What is Component Composition?",
      "options": [
        "Combining small focused components to build complex UIs",
        "Writing the entire app in one 2000-line file",
        "Using inheritance (extends)",
        "Compiling CSS files"
      ],
      "correctIndex": 0,
      "hint": "React favors composition over inheritance."
    },
    {
      "id": "m2-pq-12",
      "prompt": "How do you pass a number `25` as a prop (not the string '25')?",
      "options": [
        "<User age='25' />",
        "<User age=(25) />",
        "<User age=[25] />",
        "<User age={25} />"
      ],
      "correctIndex": 3,
      "hint": "Use curly braces {} for non-string values."
    },
    {
      "id": "m2-pq-13",
      "prompt": "What does `<UserCard {...user} />` do?",
      "options": [
        "Deletes user properties",
        "Creates an array of cards",
        "Spreads all properties of the `user` object as individual props",
        "Converts user to a string"
      ],
      "correctIndex": 2,
      "hint": "JSX prop spreading passes each key as a prop."
    },
    {
      "id": "m2-pq-14",
      "prompt": "What is the main difference between a Component and a Prop?",
      "options": [
        "They are identical",
        "A component is the reusable UI function; props are the data passed into it",
        "Props are CSS; components are HTML",
        "Components cannot receive props"
      ],
      "correctIndex": 1,
      "hint": "Think function (Component) vs arguments (Props)."
    },
    {
      "id": "m2-pq-15",
      "prompt": "Which syntax cleanly destructures `name` and `price` props?",
      "options": [
        "function Product({ name, price }) { ... }",
        "function Product([name, price]) { ... }",
        "function Product(name, price) { ... }",
        "function Product(this.name) { ... }"
      ],
      "correctIndex": 0,
      "hint": "Destructure the first parameter object with {}."
    },
    {
      "id": "m2-pq-16",
      "prompt": "What is `PropTypes.string.isRequired` used for?",
      "options": [
        "Encrypting props",
        "Converting numbers to strings",
        "Fetching API data",
        "Runtime warning if a required string prop is missing or wrong type"
      ],
      "correctIndex": 3,
      "hint": "PropTypes provides runtime prop validation."
    },
    {
      "id": "m2-pq-17",
      "prompt": "Why are Functional Components preferred over Class Components in modern React?",
      "options": [
        "Class components cannot render HTML",
        "Functional components don't use JSX",
        "Simpler syntax, Hooks support, and less boilerplate",
        "Vite bans classes"
      ],
      "correctIndex": 2,
      "hint": "Hooks made functional components the modern React standard."
    },
    {
      "id": "m2-pq-18",
      "prompt": "What happens if you pass `<Button onClick={handleSave()} />` with parentheses?",
      "options": [
        "It waits for the click",
        "handleSave runs immediately during render instead of on click",
        "It passes the function safely",
        "Nothing runs"
      ],
      "correctIndex": 1,
      "hint": "Pass the function reference `onClick={handleSave}` or `() => handleSave()`."
    },
    {
      "id": "m2-pq-19",
      "prompt": "Can a component render itself or nest other components inside its JSX?",
      "options": [
        "Yes, components can freely nest other components",
        "No, only App can render components",
        "Only 2 levels deep",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "Component trees can nest as deeply as needed."
    },
    {
      "id": "m2-pq-20",
      "prompt": "Which prop name is conventional for a click callback passed to a custom button?",
      "options": [
        "clickFunction",
        "doClickNow",
        "event_click",
        "onClick or onSelect"
      ],
      "correctIndex": 3,
      "hint": "React convention prefixes callback props with `on`."
    },
    {
      "id": "m2-pq-21",
      "prompt": "If `<Card />` receives no children, what is `props.children`?",
      "options": [
        "empty string ''",
        "0",
        "undefined",
        "false"
      ],
      "correctIndex": 2,
      "hint": "Missing props evaluate to undefined."
    },
    {
      "id": "m2-pq-22",
      "prompt": "How do you pass a JSX icon as a prop?",
      "options": [
        "<Button icon='<StarIcon />' />",
        "<Button icon={<StarIcon />} />",
        "<Button icon=StarIcon />",
        "<Button icon={StarIcon()} />"
      ],
      "correctIndex": 1,
      "hint": "JSX is a valid JS expression inside {}."
    },
    {
      "id": "m2-pq-23",
      "prompt": "What is a 'pure' React component?",
      "options": [
        "Given the same props, it always returns the same JSX without side effects",
        "A component with no CSS",
        "A component with 10 useEffects",
        "A component that mutates global variables"
      ],
      "correctIndex": 0,
      "hint": "Purity keeps rendering predictable."
    },
    {
      "id": "m2-pq-24",
      "prompt": "How do you pass multiple elements via `children`?",
      "options": [
        "Pass an array string",
        "Use children1 and children2",
        "Wrap in quotes",
        "Place all elements between <Wrapper>...</Wrapper>"
      ],
      "correctIndex": 3,
      "hint": "React passes all nested elements as props.children."
    },
    {
      "id": "m2-pq-25",
      "prompt": "Why shouldn't you define a child component inside another component's render body?",
      "options": [
        "JavaScript forbids nested functions",
        "Props won't work",
        "It gets recreated on every render, resetting its state and DOM",
        "CSS disappears"
      ],
      "correctIndex": 2,
      "hint": "Always define components at the top level of a module."
    },
    {
      "id": "m2-pq-26",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: How must every custom React component name start?",
      "options": [
        "With a lowercase letter",
        "With an underscore _",
        "With an Uppercase letter (PascalCase)",
        "With a number"
      ],
      "correctIndex": 2,
      "hint": "React treats lowercase tags as built-in HTML elements."
    },
    {
      "id": "m2-pq-27",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: What are `props` in React?",
      "options": [
        "Internal mutable component memory",
        "Browser cookies",
        "CSS variables",
        "Read-only inputs passed from parent to child component"
      ],
      "correctIndex": 3,
      "hint": "Props are like function parameters passed down the tree."
    },
    {
      "id": "m2-pq-28",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: Can a child component directly modify `props.title = 'New'`?",
      "options": [
        "No, props are strictly read-only (immutable)",
        "Yes, anytime",
        "Only in functional components",
        "Only if title is a string"
      ],
      "correctIndex": 0,
      "hint": "Never mutate props directly."
    },
    {
      "id": "m2-pq-29",
      "prompt": "[Real-World Debug — Components & Props] During a project build, What is the special prop used to pass nested JSX between opening and closing tags?",
      "options": [
        "innerHTML",
        "children",
        "content",
        "slot"
      ],
      "correctIndex": 1,
      "hint": "Everything between <Card>...</Card> arrives as props.children."
    },
    {
      "id": "m2-pq-30",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: How do you set a default prop value in a modern functional component?",
      "options": [
        "Card.setDefault('role', 'Student')",
        "default props.role = 'Student'",
        "function Card({ role = 'Student' })",
        "useDefault('Student')"
      ],
      "correctIndex": 2,
      "hint": "Use standard ES6 default parameter syntax while destructuring."
    },
    {
      "id": "m2-pq-31",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: What is One-Way Data Flow in React?",
      "options": [
        "Child components edit parent variables directly",
        "Data flows randomly",
        "Props flow from CSS to JS",
        "Data flows top-down from parent to child via props"
      ],
      "correctIndex": 3,
      "hint": "Parent passes data down; child notifies parent via callback props."
    },
    {
      "id": "m2-pq-32",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: How can a child component send data back up to its parent?",
      "options": [
        "By calling a callback function passed down as a prop",
        "By mutating props directly",
        "By reading parent state globally",
        "By reloading the page"
      ],
      "correctIndex": 0,
      "hint": "Example: parent passes onSelect={handleSelect}."
    },
    {
      "id": "m2-pq-33",
      "prompt": "[Real-World Debug — Components & Props] During a project build, What is Prop Drilling?",
      "options": [
        "Deleting unused props",
        "Passing props through many intermediate components that don't use them",
        "Validating props with PropTypes",
        "Destructuring props"
      ],
      "correctIndex": 1,
      "hint": "Prop drilling happens in deeply nested component trees."
    },
    {
      "id": "m2-pq-34",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: Which data types can be passed as props in React?",
      "options": [
        "Only strings and numbers",
        "Only JSON strings",
        "Strings, numbers, booleans, arrays, objects, functions, and JSX",
        "Only primitive values"
      ],
      "correctIndex": 2,
      "hint": "Any valid JavaScript value can be passed as a prop."
    },
    {
      "id": "m2-pq-35",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: How do you pass a boolean prop `isVerified` as `true` in shorthand?",
      "options": [
        "<Badge isVerified='false' />",
        "<Badge !isVerified />",
        "<Badge isVerified={} />",
        "<Badge isVerified />"
      ],
      "correctIndex": 3,
      "hint": "Omitting the value defaults a prop to true."
    },
    {
      "id": "m2-pq-36",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: What is Component Composition?",
      "options": [
        "Combining small focused components to build complex UIs",
        "Writing the entire app in one 2000-line file",
        "Using inheritance (extends)",
        "Compiling CSS files"
      ],
      "correctIndex": 0,
      "hint": "React favors composition over inheritance."
    },
    {
      "id": "m2-pq-37",
      "prompt": "[Real-World Debug — Components & Props] During a project build, How do you pass a number `25` as a prop (not the string '25')?",
      "options": [
        "<User age='25' />",
        "<User age={25} />",
        "<User age=(25) />",
        "<User age=[25] />"
      ],
      "correctIndex": 1,
      "hint": "Use curly braces {} for non-string values."
    },
    {
      "id": "m2-pq-38",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: What does `<UserCard {...user} />` do?",
      "options": [
        "Deletes user properties",
        "Creates an array of cards",
        "Spreads all properties of the `user` object as individual props",
        "Converts user to a string"
      ],
      "correctIndex": 2,
      "hint": "JSX prop spreading passes each key as a prop."
    },
    {
      "id": "m2-pq-39",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: What is the main difference between a Component and a Prop?",
      "options": [
        "They are identical",
        "Props are CSS; components are HTML",
        "Components cannot receive props",
        "A component is the reusable UI function; props are the data passed into it"
      ],
      "correctIndex": 3,
      "hint": "Think function (Component) vs arguments (Props)."
    },
    {
      "id": "m2-pq-40",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: Which syntax cleanly destructures `name` and `price` props?",
      "options": [
        "function Product({ name, price }) { ... }",
        "function Product([name, price]) { ... }",
        "function Product(name, price) { ... }",
        "function Product(this.name) { ... }"
      ],
      "correctIndex": 0,
      "hint": "Destructure the first parameter object with {}."
    },
    {
      "id": "m2-pq-41",
      "prompt": "[Real-World Debug — Components & Props] During a project build, What is `PropTypes.string.isRequired` used for?",
      "options": [
        "Encrypting props",
        "Runtime warning if a required string prop is missing or wrong type",
        "Converting numbers to strings",
        "Fetching API data"
      ],
      "correctIndex": 1,
      "hint": "PropTypes provides runtime prop validation."
    },
    {
      "id": "m2-pq-42",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: Why are Functional Components preferred over Class Components in modern React?",
      "options": [
        "Class components cannot render HTML",
        "Functional components don't use JSX",
        "Simpler syntax, Hooks support, and less boilerplate",
        "Vite bans classes"
      ],
      "correctIndex": 2,
      "hint": "Hooks made functional components the modern React standard."
    },
    {
      "id": "m2-pq-43",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: What happens if you pass `<Button onClick={handleSave()} />` with parentheses?",
      "options": [
        "It waits for the click",
        "It passes the function safely",
        "Nothing runs",
        "handleSave runs immediately during render instead of on click"
      ],
      "correctIndex": 3,
      "hint": "Pass the function reference `onClick={handleSave}` or `() => handleSave()`."
    },
    {
      "id": "m2-pq-44",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: Can a component render itself or nest other components inside its JSX?",
      "options": [
        "Yes, components can freely nest other components",
        "No, only App can render components",
        "Only 2 levels deep",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "Component trees can nest as deeply as needed."
    },
    {
      "id": "m2-pq-45",
      "prompt": "[Real-World Debug — Components & Props] During a project build, Which prop name is conventional for a click callback passed to a custom button?",
      "options": [
        "clickFunction",
        "onClick or onSelect",
        "doClickNow",
        "event_click"
      ],
      "correctIndex": 1,
      "hint": "React convention prefixes callback props with `on`."
    },
    {
      "id": "m2-pq-46",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: If `<Card />` receives no children, what is `props.children`?",
      "options": [
        "empty string ''",
        "0",
        "undefined",
        "false"
      ],
      "correctIndex": 2,
      "hint": "Missing props evaluate to undefined."
    },
    {
      "id": "m2-pq-47",
      "prompt": "[Quick Check — Components & Props] Verify your understanding: How do you pass a JSX icon as a prop?",
      "options": [
        "<Button icon='<StarIcon />' />",
        "<Button icon=StarIcon />",
        "<Button icon={StarIcon()} />",
        "<Button icon={<StarIcon />} />"
      ],
      "correctIndex": 3,
      "hint": "JSX is a valid JS expression inside {}."
    },
    {
      "id": "m2-pq-48",
      "prompt": "[Code Review — Components & Props] Which statement is TRUE regarding: What is a 'pure' React component?",
      "options": [
        "Given the same props, it always returns the same JSX without side effects",
        "A component with no CSS",
        "A component with 10 useEffects",
        "A component that mutates global variables"
      ],
      "correctIndex": 0,
      "hint": "Purity keeps rendering predictable."
    },
    {
      "id": "m2-pq-49",
      "prompt": "[Real-World Debug — Components & Props] During a project build, How do you pass multiple elements via `children`?",
      "options": [
        "Pass an array string",
        "Place all elements between <Wrapper>...</Wrapper>",
        "Use children1 and children2",
        "Wrap in quotes"
      ],
      "correctIndex": 1,
      "hint": "React passes all nested elements as props.children."
    },
    {
      "id": "m2-pq-50",
      "prompt": "[Best Practice — Components & Props] Choose the right answer: Why shouldn't you define a child component inside another component's render body?",
      "options": [
        "JavaScript forbids nested functions",
        "Props won't work",
        "It gets recreated on every render, resetting its state and DOM",
        "CSS disappears"
      ],
      "correctIndex": 2,
      "hint": "Always define components at the top level of a module."
    }
  ],
  "m3": [
    {
      "id": "m3-pq-1",
      "prompt": "What does `useState(0)` return?",
      "options": [
        "Just the number 0",
        "An object { value, set }",
        "A Promise",
        "An array of [currentValue, setterFunction]"
      ],
      "correctIndex": 3,
      "hint": "Use array destructuring: const [count, setCount] = useState(0)."
    },
    {
      "id": "m3-pq-2",
      "prompt": "Why use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
      "options": [
        "It is shorter to type",
        "Direct values are deprecated",
        "It always reads the latest queued state even across batched updates",
        "It skips re-rendering"
      ],
      "correctIndex": 2,
      "hint": "Functional updates prevent stale state bugs."
    },
    {
      "id": "m3-pq-3",
      "prompt": "What is Automatic Batching in React 18+?",
      "options": [
        "Saving state to localStorage",
        "Grouping multiple state updates into a single re-render for performance",
        "Running useState in a loop",
        "Deleting old state"
      ],
      "correctIndex": 1,
      "hint": "React batches multiple setters called together."
    },
    {
      "id": "m3-pq-4",
      "prompt": "What happens if you mutate state directly (`items.push('x'); setItems(items)`)?",
      "options": [
        "React sees the same array reference and skips re-rendering",
        "React re-renders twice",
        "The array duplicates",
        "Vite crashes"
      ],
      "correctIndex": 0,
      "hint": "Always create a new array/object reference: `[...items, 'x']`."
    },
    {
      "id": "m3-pq-5",
      "prompt": "What is Lazy Initial State in `useState(() => compute())`?",
      "options": [
        "State updates after 5 seconds",
        "State never updates",
        "State is shared globally",
        "The initializer function runs only once on the initial render"
      ],
      "correctIndex": 3,
      "hint": "Pass a function reference without calling it: `useState(initFn)`."
    },
    {
      "id": "m3-pq-6",
      "prompt": "How do you immutably update `city` inside `user` state object?",
      "options": [
        "user.city = 'Surat'; setUser(user);",
        "setUser({ city: 'Surat' })",
        "setUser(prev => ({ ...prev, city: 'Surat' }))",
        "user.setCity('Surat')"
      ],
      "correctIndex": 2,
      "hint": "Spread previous properties so you don't lose `name` or other keys."
    },
    {
      "id": "m3-pq-7",
      "prompt": "How do you remove an item with `id === 3` from an array state?",
      "options": [
        "items.splice(3, 1); setItems(items);",
        "setItems(prev => prev.filter(item => item.id !== 3))",
        "delete items[3]",
        "setItems(prev => prev.pop())"
      ],
      "correctIndex": 1,
      "hint": "filter() returns a brand new array without the removed item."
    },
    {
      "id": "m3-pq-8",
      "prompt": "How do you update one object inside an array state by `id`?",
      "options": [
        "setItems(prev => prev.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x))",
        "items[id].qty++",
        "setItems(items.find(id))",
        "items.push(id)"
      ],
      "correctIndex": 0,
      "hint": "map() creates a new array and replaces only the matching item."
    },
    {
      "id": "m3-pq-9",
      "prompt": "What is Derived State?",
      "options": [
        "State stored in Redux",
        "State fetched from SQL",
        "A global window variable",
        "A value calculated directly during render from existing state/props"
      ],
      "correctIndex": 3,
      "hint": "Example: `const total = cart.reduce(...)` — no extra useState needed!"
    },
    {
      "id": "m3-pq-10",
      "prompt": "When should you Lift State Up?",
      "options": [
        "When state is only used by one button",
        "To avoid using props",
        "When two sibling components need to share or sync the same state",
        "To disable re-renders"
      ],
      "correctIndex": 2,
      "hint": "Move useState to the closest common parent."
    },
    {
      "id": "m3-pq-11",
      "prompt": "Where are you allowed to call `useState()` according to the Rules of Hooks?",
      "options": [
        "Inside an `if` condition",
        "At the top level of a React function component or custom hook",
        "Inside a `for` loop",
        "Inside a regular nested click handler"
      ],
      "correctIndex": 1,
      "hint": "Hooks must run in the exact same order on every render."
    },
    {
      "id": "m3-pq-12",
      "prompt": "What is Stale State inside a `setTimeout` closure?",
      "options": [
        "The callback captured an older render's state value instead of the latest",
        "State expired after 24 hours",
        "Browser cache is full",
        "useState returned null"
      ],
      "correctIndex": 0,
      "hint": "Use functional updates `prev => ...` to read fresh state inside timers."
    },
    {
      "id": "m3-pq-13",
      "prompt": "Does calling `setCount(5)` when `count` is already `5` trigger a re-render?",
      "options": [
        "Yes, always",
        "It throws an error",
        "It resets to 0",
        "No, React bails out using Object.is() comparison"
      ],
      "correctIndex": 3,
      "hint": "Identical values skip unnecessary re-renders."
    },
    {
      "id": "m3-pq-14",
      "prompt": "Why shouldn't you mirror a prop into `useState(props.value)` unnecessarily?",
      "options": [
        "useState cannot accept props",
        "It breaks JSX",
        "The state won't automatically update when the parent prop changes",
        "Props become mutable"
      ],
      "correctIndex": 2,
      "hint": "Keep a single source of truth whenever possible."
    },
    {
      "id": "m3-pq-15",
      "prompt": "What happens to local `useState` when a component unmounts?",
      "options": [
        "It persists forever in RAM",
        "Its state is destroyed and reset on next mount",
        "It moves to parent",
        "It saves to cookies"
      ],
      "correctIndex": 1,
      "hint": "Unmounted components lose local state."
    },
    {
      "id": "m3-pq-16",
      "prompt": "How do you toggle a boolean state `isOpen` safely?",
      "options": [
        "setIsOpen(prev => !prev)",
        "isOpen = !isOpen",
        "setIsOpen(toggle)",
        "useState(!isOpen)"
      ],
      "correctIndex": 0,
      "hint": "Functional toggle guarantees accuracy."
    },
    {
      "id": "m3-pq-17",
      "prompt": "If `count` is 0 and one click runs `setCount(count + 1); setCount(count + 1);`, what is the final value?",
      "options": [
        "2",
        "0",
        "3",
        "1"
      ],
      "correctIndex": 3,
      "hint": "Both calls read snapshot 0 and schedule 0 + 1."
    },
    {
      "id": "m3-pq-18",
      "prompt": "If `count` is 0 and one click runs `setCount(c => c + 1); setCount(c => c + 1);`, what is the final value?",
      "options": [
        "1",
        "0",
        "2",
        "3"
      ],
      "correctIndex": 2,
      "hint": "Functional updates chain cleanly: 0 -> 1 -> 2."
    },
    {
      "id": "m3-pq-19",
      "prompt": "How do you update a nested object `user.address.pin` immutably?",
      "options": [
        "user.address.pin = '380001'",
        "setUser(prev => ({ ...prev, address: { ...prev.address, pin: '380001' } }))",
        "setUser({ ...prev, pin: '380001' })",
        "Object.assign(user, '380001')"
      ],
      "correctIndex": 1,
      "hint": "Spread every nested level that changes."
    },
    {
      "id": "m3-pq-20",
      "prompt": "Does changing a normal local variable `let x = 0; x++` update the React screen?",
      "options": [
        "No, React only re-renders when a state setter is called",
        "Yes, automatically",
        "Only in Vite",
        "Only inside Fragments"
      ],
      "correctIndex": 0,
      "hint": "Use useState for values that affect the rendered UI."
    },
    {
      "id": "m3-pq-21",
      "prompt": "What is the difference between `setState(fn())` and `useState(fn)`?",
      "options": [
        "They are identical",
        "`useState(fn)` never runs",
        "`useState(fn())` is faster",
        "`useState(fn)` calls fn once; `useState(fn())` calls fn on every render"
      ],
      "correctIndex": 3,
      "hint": "Pass the function reference without parentheses for lazy init."
    },
    {
      "id": "m3-pq-22",
      "prompt": "Can a single React component call `useState` multiple times?",
      "options": [
        "No, max 1 per component",
        "Max 3 per component",
        "Yes, call useState once per independent piece of state",
        "Only inside arrays"
      ],
      "correctIndex": 2,
      "hint": "Splitting unrelated state makes updates cleaner."
    },
    {
      "id": "m3-pq-23",
      "prompt": "When does `console.log(count)` right after `setCount(count + 1)` show the new value?",
      "options": [
        "It immediately logs the new value",
        "It still logs the OLD value because state updates apply on the next render",
        "It logs undefined",
        "It throws an error"
      ],
      "correctIndex": 1,
      "hint": "State updates are scheduled for the next render snapshot."
    },
    {
      "id": "m3-pq-24",
      "prompt": "Which is better: storing `fullName` in state or computing `firstName + ' ' + lastName`?",
      "options": [
        "Computing it during render (Derived State)",
        "Storing a 3rd useState and syncing with useEffect",
        "Using global window.fullName",
        "Storing in sessionStorage"
      ],
      "correctIndex": 0,
      "hint": "Avoid redundant state that can go out of sync."
    },
    {
      "id": "m3-pq-25",
      "prompt": "How do you reset a state object back to its initial default?",
      "options": [
        "Call `delete form`",
        "Reload window.location",
        "Call `useState(null)`",
        "Keep `const INITIAL = {...}` outside and call `setForm(INITIAL)`"
      ],
      "correctIndex": 3,
      "hint": "Reusing an initial constant keeps resets clean."
    },
    {
      "id": "m3-pq-26",
      "prompt": "[Best Practice — State & useState] Choose the right answer: What does `useState(0)` return?",
      "options": [
        "Just the number 0",
        "An object { value, set }",
        "An array of [currentValue, setterFunction]",
        "A Promise"
      ],
      "correctIndex": 2,
      "hint": "Use array destructuring: const [count, setCount] = useState(0)."
    },
    {
      "id": "m3-pq-27",
      "prompt": "[Quick Check — State & useState] Verify your understanding: Why use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
      "options": [
        "It is shorter to type",
        "Direct values are deprecated",
        "It skips re-rendering",
        "It always reads the latest queued state even across batched updates"
      ],
      "correctIndex": 3,
      "hint": "Functional updates prevent stale state bugs."
    },
    {
      "id": "m3-pq-28",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: What is Automatic Batching in React 18+?",
      "options": [
        "Grouping multiple state updates into a single re-render for performance",
        "Saving state to localStorage",
        "Running useState in a loop",
        "Deleting old state"
      ],
      "correctIndex": 0,
      "hint": "React batches multiple setters called together."
    },
    {
      "id": "m3-pq-29",
      "prompt": "[Real-World Debug — State & useState] During a project build, What happens if you mutate state directly (`items.push('x'); setItems(items)`)?",
      "options": [
        "React re-renders twice",
        "React sees the same array reference and skips re-rendering",
        "The array duplicates",
        "Vite crashes"
      ],
      "correctIndex": 1,
      "hint": "Always create a new array/object reference: `[...items, 'x']`."
    },
    {
      "id": "m3-pq-30",
      "prompt": "[Best Practice — State & useState] Choose the right answer: What is Lazy Initial State in `useState(() => compute())`?",
      "options": [
        "State updates after 5 seconds",
        "State never updates",
        "The initializer function runs only once on the initial render",
        "State is shared globally"
      ],
      "correctIndex": 2,
      "hint": "Pass a function reference without calling it: `useState(initFn)`."
    },
    {
      "id": "m3-pq-31",
      "prompt": "[Quick Check — State & useState] Verify your understanding: How do you immutably update `city` inside `user` state object?",
      "options": [
        "user.city = 'Surat'; setUser(user);",
        "setUser({ city: 'Surat' })",
        "user.setCity('Surat')",
        "setUser(prev => ({ ...prev, city: 'Surat' }))"
      ],
      "correctIndex": 3,
      "hint": "Spread previous properties so you don't lose `name` or other keys."
    },
    {
      "id": "m3-pq-32",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: How do you remove an item with `id === 3` from an array state?",
      "options": [
        "setItems(prev => prev.filter(item => item.id !== 3))",
        "items.splice(3, 1); setItems(items);",
        "delete items[3]",
        "setItems(prev => prev.pop())"
      ],
      "correctIndex": 0,
      "hint": "filter() returns a brand new array without the removed item."
    },
    {
      "id": "m3-pq-33",
      "prompt": "[Real-World Debug — State & useState] During a project build, How do you update one object inside an array state by `id`?",
      "options": [
        "items[id].qty++",
        "setItems(prev => prev.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x))",
        "setItems(items.find(id))",
        "items.push(id)"
      ],
      "correctIndex": 1,
      "hint": "map() creates a new array and replaces only the matching item."
    },
    {
      "id": "m3-pq-34",
      "prompt": "[Best Practice — State & useState] Choose the right answer: What is Derived State?",
      "options": [
        "State stored in Redux",
        "State fetched from SQL",
        "A value calculated directly during render from existing state/props",
        "A global window variable"
      ],
      "correctIndex": 2,
      "hint": "Example: `const total = cart.reduce(...)` — no extra useState needed!"
    },
    {
      "id": "m3-pq-35",
      "prompt": "[Quick Check — State & useState] Verify your understanding: When should you Lift State Up?",
      "options": [
        "When state is only used by one button",
        "To avoid using props",
        "To disable re-renders",
        "When two sibling components need to share or sync the same state"
      ],
      "correctIndex": 3,
      "hint": "Move useState to the closest common parent."
    },
    {
      "id": "m3-pq-36",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: Where are you allowed to call `useState()` according to the Rules of Hooks?",
      "options": [
        "At the top level of a React function component or custom hook",
        "Inside an `if` condition",
        "Inside a `for` loop",
        "Inside a regular nested click handler"
      ],
      "correctIndex": 0,
      "hint": "Hooks must run in the exact same order on every render."
    },
    {
      "id": "m3-pq-37",
      "prompt": "[Real-World Debug — State & useState] During a project build, What is Stale State inside a `setTimeout` closure?",
      "options": [
        "State expired after 24 hours",
        "The callback captured an older render's state value instead of the latest",
        "Browser cache is full",
        "useState returned null"
      ],
      "correctIndex": 1,
      "hint": "Use functional updates `prev => ...` to read fresh state inside timers."
    },
    {
      "id": "m3-pq-38",
      "prompt": "[Best Practice — State & useState] Choose the right answer: Does calling `setCount(5)` when `count` is already `5` trigger a re-render?",
      "options": [
        "Yes, always",
        "It throws an error",
        "No, React bails out using Object.is() comparison",
        "It resets to 0"
      ],
      "correctIndex": 2,
      "hint": "Identical values skip unnecessary re-renders."
    },
    {
      "id": "m3-pq-39",
      "prompt": "[Quick Check — State & useState] Verify your understanding: Why shouldn't you mirror a prop into `useState(props.value)` unnecessarily?",
      "options": [
        "useState cannot accept props",
        "It breaks JSX",
        "Props become mutable",
        "The state won't automatically update when the parent prop changes"
      ],
      "correctIndex": 3,
      "hint": "Keep a single source of truth whenever possible."
    },
    {
      "id": "m3-pq-40",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: What happens to local `useState` when a component unmounts?",
      "options": [
        "Its state is destroyed and reset on next mount",
        "It persists forever in RAM",
        "It moves to parent",
        "It saves to cookies"
      ],
      "correctIndex": 0,
      "hint": "Unmounted components lose local state."
    },
    {
      "id": "m3-pq-41",
      "prompt": "[Real-World Debug — State & useState] During a project build, How do you toggle a boolean state `isOpen` safely?",
      "options": [
        "isOpen = !isOpen",
        "setIsOpen(prev => !prev)",
        "setIsOpen(toggle)",
        "useState(!isOpen)"
      ],
      "correctIndex": 1,
      "hint": "Functional toggle guarantees accuracy."
    },
    {
      "id": "m3-pq-42",
      "prompt": "[Best Practice — State & useState] Choose the right answer: If `count` is 0 and one click runs `setCount(count + 1); setCount(count + 1);`, what is the final value?",
      "options": [
        "2",
        "0",
        "1",
        "3"
      ],
      "correctIndex": 2,
      "hint": "Both calls read snapshot 0 and schedule 0 + 1."
    },
    {
      "id": "m3-pq-43",
      "prompt": "[Quick Check — State & useState] Verify your understanding: If `count` is 0 and one click runs `setCount(c => c + 1); setCount(c => c + 1);`, what is the final value?",
      "options": [
        "1",
        "0",
        "3",
        "2"
      ],
      "correctIndex": 3,
      "hint": "Functional updates chain cleanly: 0 -> 1 -> 2."
    },
    {
      "id": "m3-pq-44",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: How do you update a nested object `user.address.pin` immutably?",
      "options": [
        "setUser(prev => ({ ...prev, address: { ...prev.address, pin: '380001' } }))",
        "user.address.pin = '380001'",
        "setUser({ ...prev, pin: '380001' })",
        "Object.assign(user, '380001')"
      ],
      "correctIndex": 0,
      "hint": "Spread every nested level that changes."
    },
    {
      "id": "m3-pq-45",
      "prompt": "[Real-World Debug — State & useState] During a project build, Does changing a normal local variable `let x = 0; x++` update the React screen?",
      "options": [
        "Yes, automatically",
        "No, React only re-renders when a state setter is called",
        "Only in Vite",
        "Only inside Fragments"
      ],
      "correctIndex": 1,
      "hint": "Use useState for values that affect the rendered UI."
    },
    {
      "id": "m3-pq-46",
      "prompt": "[Best Practice — State & useState] Choose the right answer: What is the difference between `setState(fn())` and `useState(fn)`?",
      "options": [
        "They are identical",
        "`useState(fn)` never runs",
        "`useState(fn)` calls fn once; `useState(fn())` calls fn on every render",
        "`useState(fn())` is faster"
      ],
      "correctIndex": 2,
      "hint": "Pass the function reference without parentheses for lazy init."
    },
    {
      "id": "m3-pq-47",
      "prompt": "[Quick Check — State & useState] Verify your understanding: Can a single React component call `useState` multiple times?",
      "options": [
        "No, max 1 per component",
        "Max 3 per component",
        "Only inside arrays",
        "Yes, call useState once per independent piece of state"
      ],
      "correctIndex": 3,
      "hint": "Splitting unrelated state makes updates cleaner."
    },
    {
      "id": "m3-pq-48",
      "prompt": "[Code Review — State & useState] Which statement is TRUE regarding: When does `console.log(count)` right after `setCount(count + 1)` show the new value?",
      "options": [
        "It still logs the OLD value because state updates apply on the next render",
        "It immediately logs the new value",
        "It logs undefined",
        "It throws an error"
      ],
      "correctIndex": 0,
      "hint": "State updates are scheduled for the next render snapshot."
    },
    {
      "id": "m3-pq-49",
      "prompt": "[Real-World Debug — State & useState] During a project build, Which is better: storing `fullName` in state or computing `firstName + ' ' + lastName`?",
      "options": [
        "Storing a 3rd useState and syncing with useEffect",
        "Computing it during render (Derived State)",
        "Using global window.fullName",
        "Storing in sessionStorage"
      ],
      "correctIndex": 1,
      "hint": "Avoid redundant state that can go out of sync."
    },
    {
      "id": "m3-pq-50",
      "prompt": "[Best Practice — State & useState] Choose the right answer: How do you reset a state object back to its initial default?",
      "options": [
        "Call `delete form`",
        "Reload window.location",
        "Keep `const INITIAL = {...}` outside and call `setForm(INITIAL)`",
        "Call `useState(null)`"
      ],
      "correctIndex": 2,
      "hint": "Reusing an initial constant keeps resets clean."
    }
  ],
  "m4": [
    {
      "id": "m4-pq-1",
      "prompt": "How are event names written in React JSX?",
      "options": [
        "camelCase (onClick, onChange, onSubmit)",
        "lowercase (onclick, onchange)",
        "kebab-case (on-click)",
        "UPPERCASE (ONCLICK)"
      ],
      "correctIndex": 0,
      "hint": "React events use camelCase."
    },
    {
      "id": "m4-pq-2",
      "prompt": "What is a SyntheticEvent in React?",
      "options": [
        "A fake error",
        "A CSS animation",
        "A Node.js timer",
        "A cross-browser wrapper around the browser's native event"
      ],
      "correctIndex": 3,
      "hint": "It provides a consistent event API across all browsers."
    },
    {
      "id": "m4-pq-3",
      "prompt": "What does `e.target.value` return inside an `<input onChange={...} />`?",
      "options": [
        "The input's CSS class",
        "The parent div's id",
        "The current text inside the input field",
        "A boolean"
      ],
      "correctIndex": 2,
      "hint": "e.target is the DOM input element."
    },
    {
      "id": "m4-pq-4",
      "prompt": "What happens if you write `<button onClick={handleClick()}>Save</button>`?",
      "options": [
        "It waits for click",
        "handleClick executes immediately during render instead of on click",
        "It logs a warning only",
        "It disables the button"
      ],
      "correctIndex": 1,
      "hint": "Pass `onClick={handleClick}` without parentheses."
    },
    {
      "id": "m4-pq-5",
      "prompt": "How do you pass an argument `id` to an event handler safely?",
      "options": [
        "onClick={() => handleDelete(id)}",
        "onClick={handleDelete(id)}",
        "onClick={handleDelete, id}",
        "onClick='handleDelete(id)'"
      ],
      "correctIndex": 0,
      "hint": "Wrap the call inside an arrow function."
    },
    {
      "id": "m4-pq-6",
      "prompt": "What does `e.preventDefault()` do inside a form's `onSubmit`?",
      "options": [
        "Clears all inputs",
        "Stops event bubbling",
        "Closes the browser tab",
        "Stops the browser from reloading the page"
      ],
      "correctIndex": 3,
      "hint": "Default HTML form submission triggers a full page reload."
    },
    {
      "id": "m4-pq-7",
      "prompt": "What does `e.stopPropagation()` do?",
      "options": [
        "Stops page reload",
        "Cancels React re-render",
        "Stops the event from bubbling up to parent elements",
        "Disables keyboard input"
      ],
      "correctIndex": 2,
      "hint": "Use it when a child button is inside a clickable parent card."
    },
    {
      "id": "m4-pq-8",
      "prompt": "What is Event Bubbling?",
      "options": [
        "Events fire from window down to target",
        "An event fires on the innermost target first, then propagates up through parents",
        "Events fire randomly",
        "Events never reach parents"
      ],
      "correctIndex": 1,
      "hint": "Most React events bubble upward."
    },
    {
      "id": "m4-pq-9",
      "prompt": "How do you listen to an event during the Capturing phase in React?",
      "options": [
        "Append Capture: onClickCapture={handler}",
        "Add capture={true}",
        "Use onCaptureClick",
        "Use nativeCapture"
      ],
      "correctIndex": 0,
      "hint": "React provides Capture variants like onClickCapture."
    },
    {
      "id": "m4-pq-10",
      "prompt": "What does `e.type` tell you on a SyntheticEvent?",
      "options": [
        "The input type ('text')",
        "The user's browser",
        "The component name",
        "The event type string (e.g., 'click', 'change', 'submit')"
      ],
      "correctIndex": 3,
      "hint": "e.type returns the name of the triggered event."
    },
    {
      "id": "m4-pq-11",
      "prompt": "What is the difference between `e.target` and `e.currentTarget`?",
      "options": [
        "They are always different DOMs",
        "e.target is always window",
        "e.target is the clicked element; e.currentTarget is the element with the handler attached",
        "e.currentTarget is deprecated"
      ],
      "correctIndex": 2,
      "hint": "Useful when handling clicks on parent containers."
    },
    {
      "id": "m4-pq-12",
      "prompt": "When should you extract an inline handler into a separate named function?",
      "options": [
        "Never",
        "When the logic is more than 1–2 lines or reused in multiple places",
        "Only for forms",
        "Only for class components"
      ],
      "correctIndex": 1,
      "hint": "Separate handlers keep JSX clean and readable."
    },
    {
      "id": "m4-pq-13",
      "prompt": "Which event fires on every keystroke inside a controlled `<input>` in React?",
      "options": [
        "onChange",
        "onKeyPressOnly",
        "onSubmit",
        "onBlur"
      ],
      "correctIndex": 0,
      "hint": "In React, onChange fires immediately as the user types."
    },
    {
      "id": "m4-pq-14",
      "prompt": "Which event fires when a user presses a key down on an input?",
      "options": [
        "onType",
        "onChar",
        "onInputKey",
        "onKeyDown"
      ],
      "correctIndex": 3,
      "hint": "Check `e.key === 'Enter'` inside onKeyDown."
    },
    {
      "id": "m4-pq-15",
      "prompt": "How do you detect the Enter key inside `onKeyDown`?",
      "options": [
        "if (e.enter === true)",
        "if (e.target === 'Enter')",
        "if (e.key === 'Enter') { ... }",
        "if (e.type === 'Enter')"
      ],
      "correctIndex": 2,
      "hint": "e.key gives the readable key name like 'Enter' or 'Escape'."
    },
    {
      "id": "m4-pq-16",
      "prompt": "Can you pass both custom arguments and the event object `e`?",
      "options": [
        "No, only one is allowed",
        "Yes: onClick={(e) => handleEdit(e, item.id)}",
        "Only with bind()",
        "Only in TypeScript"
      ],
      "correctIndex": 1,
      "hint": "Forward `e` from the arrow function parameter."
    },
    {
      "id": "m4-pq-17",
      "prompt": "In React, does returning `false` from an event handler stop default behavior?",
      "options": [
        "No — you must explicitly call `e.preventDefault()`",
        "Yes, just like old HTML",
        "Yes, in Vite only",
        "It crashes React"
      ],
      "correctIndex": 0,
      "hint": "Always call e.preventDefault() explicitly."
    },
    {
      "id": "m4-pq-18",
      "prompt": "Which event fires when a user moves their mouse over an element?",
      "options": [
        "onHover",
        "onCursor",
        "onFocusOnly",
        "onMouseEnter / onMouseOver"
      ],
      "correctIndex": 3,
      "hint": "React uses standard DOM mouse event names in camelCase."
    },
    {
      "id": "m4-pq-19",
      "prompt": "Which event fires when an input loses focus?",
      "options": [
        "onUnfocus",
        "onLeave",
        "onBlur",
        "onExit"
      ],
      "correctIndex": 2,
      "hint": "onBlur is great for showing field validation after the user leaves an input."
    },
    {
      "id": "m4-pq-20",
      "prompt": "Which event fires when an input gains focus?",
      "options": [
        "onActive",
        "onFocus",
        "onClickOnly",
        "onEnter"
      ],
      "correctIndex": 1,
      "hint": "Pair onFocus and onBlur for focus state."
    },
    {
      "id": "m4-pq-21",
      "prompt": "Can you attach `onClick` directly to a custom component `<MyCard onClick={fn} />`?",
      "options": [
        "Only if MyCard accepts the `onClick` prop and passes it to a DOM element inside",
        "Yes, React attaches it automatically to everything",
        "No, custom components cannot take functions",
        "Only on buttons"
      ],
      "correctIndex": 0,
      "hint": "Custom components receive props; DOM elements attach real listeners."
    },
    {
      "id": "m4-pq-22",
      "prompt": "Where does React 17+ attach its root event delegation listener?",
      "options": [
        "On every single button separately",
        "On `window.history`",
        "Inside CSS",
        "On the React root container (`#root`), not `document`"
      ],
      "correctIndex": 3,
      "hint": "Root delegation makes multiple React trees coexist cleanly."
    },
    {
      "id": "m4-pq-23",
      "prompt": "What does `e.target.name` return on `<input name='email' />`?",
      "options": [
        "The typed value",
        "The component name",
        "'email'",
        "undefined"
      ],
      "correctIndex": 2,
      "hint": "Great for handling multiple form inputs with one handler."
    },
    {
      "id": "m4-pq-24",
      "prompt": "How do you prevent double form submissions while a request is loading?",
      "options": [
        "Call e.stopPropagation()",
        "Disable the submit button (`disabled={isSubmitting}`)",
        "Remove onSubmit",
        "Hide the form with CSS"
      ],
      "correctIndex": 1,
      "hint": "Disable button during pending async work."
    },
    {
      "id": "m4-pq-25",
      "prompt": "Which event is best for submitting a form (handles both button click and Enter key)?",
      "options": [
        "`<form onSubmit={handleSubmit}>`",
        "`<button onClick={handleSubmit}>` only",
        "`<input onKeyDown>` only",
        "`<div onSubmit>`"
      ],
      "correctIndex": 0,
      "hint": "Form onSubmit handles both Enter key and Submit button clicks."
    },
    {
      "id": "m4-pq-26",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: How are event names written in React JSX?",
      "options": [
        "lowercase (onclick, onchange)",
        "kebab-case (on-click)",
        "camelCase (onClick, onChange, onSubmit)",
        "UPPERCASE (ONCLICK)"
      ],
      "correctIndex": 2,
      "hint": "React events use camelCase."
    },
    {
      "id": "m4-pq-27",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: What is a SyntheticEvent in React?",
      "options": [
        "A fake error",
        "A CSS animation",
        "A Node.js timer",
        "A cross-browser wrapper around the browser's native event"
      ],
      "correctIndex": 3,
      "hint": "It provides a consistent event API across all browsers."
    },
    {
      "id": "m4-pq-28",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: What does `e.target.value` return inside an `<input onChange={...} />`?",
      "options": [
        "The current text inside the input field",
        "The input's CSS class",
        "The parent div's id",
        "A boolean"
      ],
      "correctIndex": 0,
      "hint": "e.target is the DOM input element."
    },
    {
      "id": "m4-pq-29",
      "prompt": "[Real-World Debug — Event Handling] During a project build, What happens if you write `<button onClick={handleClick()}>Save</button>`?",
      "options": [
        "It waits for click",
        "handleClick executes immediately during render instead of on click",
        "It logs a warning only",
        "It disables the button"
      ],
      "correctIndex": 1,
      "hint": "Pass `onClick={handleClick}` without parentheses."
    },
    {
      "id": "m4-pq-30",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: How do you pass an argument `id` to an event handler safely?",
      "options": [
        "onClick={handleDelete(id)}",
        "onClick={handleDelete, id}",
        "onClick={() => handleDelete(id)}",
        "onClick='handleDelete(id)'"
      ],
      "correctIndex": 2,
      "hint": "Wrap the call inside an arrow function."
    },
    {
      "id": "m4-pq-31",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: What does `e.preventDefault()` do inside a form's `onSubmit`?",
      "options": [
        "Clears all inputs",
        "Stops event bubbling",
        "Closes the browser tab",
        "Stops the browser from reloading the page"
      ],
      "correctIndex": 3,
      "hint": "Default HTML form submission triggers a full page reload."
    },
    {
      "id": "m4-pq-32",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: What does `e.stopPropagation()` do?",
      "options": [
        "Stops the event from bubbling up to parent elements",
        "Stops page reload",
        "Cancels React re-render",
        "Disables keyboard input"
      ],
      "correctIndex": 0,
      "hint": "Use it when a child button is inside a clickable parent card."
    },
    {
      "id": "m4-pq-33",
      "prompt": "[Real-World Debug — Event Handling] During a project build, What is Event Bubbling?",
      "options": [
        "Events fire from window down to target",
        "An event fires on the innermost target first, then propagates up through parents",
        "Events fire randomly",
        "Events never reach parents"
      ],
      "correctIndex": 1,
      "hint": "Most React events bubble upward."
    },
    {
      "id": "m4-pq-34",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: How do you listen to an event during the Capturing phase in React?",
      "options": [
        "Add capture={true}",
        "Use onCaptureClick",
        "Append Capture: onClickCapture={handler}",
        "Use nativeCapture"
      ],
      "correctIndex": 2,
      "hint": "React provides Capture variants like onClickCapture."
    },
    {
      "id": "m4-pq-35",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: What does `e.type` tell you on a SyntheticEvent?",
      "options": [
        "The input type ('text')",
        "The user's browser",
        "The component name",
        "The event type string (e.g., 'click', 'change', 'submit')"
      ],
      "correctIndex": 3,
      "hint": "e.type returns the name of the triggered event."
    },
    {
      "id": "m4-pq-36",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: What is the difference between `e.target` and `e.currentTarget`?",
      "options": [
        "e.target is the clicked element; e.currentTarget is the element with the handler attached",
        "They are always different DOMs",
        "e.target is always window",
        "e.currentTarget is deprecated"
      ],
      "correctIndex": 0,
      "hint": "Useful when handling clicks on parent containers."
    },
    {
      "id": "m4-pq-37",
      "prompt": "[Real-World Debug — Event Handling] During a project build, When should you extract an inline handler into a separate named function?",
      "options": [
        "Never",
        "When the logic is more than 1–2 lines or reused in multiple places",
        "Only for forms",
        "Only for class components"
      ],
      "correctIndex": 1,
      "hint": "Separate handlers keep JSX clean and readable."
    },
    {
      "id": "m4-pq-38",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: Which event fires on every keystroke inside a controlled `<input>` in React?",
      "options": [
        "onKeyPressOnly",
        "onSubmit",
        "onChange",
        "onBlur"
      ],
      "correctIndex": 2,
      "hint": "In React, onChange fires immediately as the user types."
    },
    {
      "id": "m4-pq-39",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: Which event fires when a user presses a key down on an input?",
      "options": [
        "onType",
        "onChar",
        "onInputKey",
        "onKeyDown"
      ],
      "correctIndex": 3,
      "hint": "Check `e.key === 'Enter'` inside onKeyDown."
    },
    {
      "id": "m4-pq-40",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: How do you detect the Enter key inside `onKeyDown`?",
      "options": [
        "if (e.key === 'Enter') { ... }",
        "if (e.enter === true)",
        "if (e.target === 'Enter')",
        "if (e.type === 'Enter')"
      ],
      "correctIndex": 0,
      "hint": "e.key gives the readable key name like 'Enter' or 'Escape'."
    },
    {
      "id": "m4-pq-41",
      "prompt": "[Real-World Debug — Event Handling] During a project build, Can you pass both custom arguments and the event object `e`?",
      "options": [
        "No, only one is allowed",
        "Yes: onClick={(e) => handleEdit(e, item.id)}",
        "Only with bind()",
        "Only in TypeScript"
      ],
      "correctIndex": 1,
      "hint": "Forward `e` from the arrow function parameter."
    },
    {
      "id": "m4-pq-42",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: In React, does returning `false` from an event handler stop default behavior?",
      "options": [
        "Yes, just like old HTML",
        "Yes, in Vite only",
        "No — you must explicitly call `e.preventDefault()`",
        "It crashes React"
      ],
      "correctIndex": 2,
      "hint": "Always call e.preventDefault() explicitly."
    },
    {
      "id": "m4-pq-43",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: Which event fires when a user moves their mouse over an element?",
      "options": [
        "onHover",
        "onCursor",
        "onFocusOnly",
        "onMouseEnter / onMouseOver"
      ],
      "correctIndex": 3,
      "hint": "React uses standard DOM mouse event names in camelCase."
    },
    {
      "id": "m4-pq-44",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: Which event fires when an input loses focus?",
      "options": [
        "onBlur",
        "onUnfocus",
        "onLeave",
        "onExit"
      ],
      "correctIndex": 0,
      "hint": "onBlur is great for showing field validation after the user leaves an input."
    },
    {
      "id": "m4-pq-45",
      "prompt": "[Real-World Debug — Event Handling] During a project build, Which event fires when an input gains focus?",
      "options": [
        "onActive",
        "onFocus",
        "onClickOnly",
        "onEnter"
      ],
      "correctIndex": 1,
      "hint": "Pair onFocus and onBlur for focus state."
    },
    {
      "id": "m4-pq-46",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: Can you attach `onClick` directly to a custom component `<MyCard onClick={fn} />`?",
      "options": [
        "Yes, React attaches it automatically to everything",
        "No, custom components cannot take functions",
        "Only if MyCard accepts the `onClick` prop and passes it to a DOM element inside",
        "Only on buttons"
      ],
      "correctIndex": 2,
      "hint": "Custom components receive props; DOM elements attach real listeners."
    },
    {
      "id": "m4-pq-47",
      "prompt": "[Quick Check — Event Handling] Verify your understanding: Where does React 17+ attach its root event delegation listener?",
      "options": [
        "On every single button separately",
        "On `window.history`",
        "Inside CSS",
        "On the React root container (`#root`), not `document`"
      ],
      "correctIndex": 3,
      "hint": "Root delegation makes multiple React trees coexist cleanly."
    },
    {
      "id": "m4-pq-48",
      "prompt": "[Code Review — Event Handling] Which statement is TRUE regarding: What does `e.target.name` return on `<input name='email' />`?",
      "options": [
        "'email'",
        "The typed value",
        "The component name",
        "undefined"
      ],
      "correctIndex": 0,
      "hint": "Great for handling multiple form inputs with one handler."
    },
    {
      "id": "m4-pq-49",
      "prompt": "[Real-World Debug — Event Handling] During a project build, How do you prevent double form submissions while a request is loading?",
      "options": [
        "Call e.stopPropagation()",
        "Disable the submit button (`disabled={isSubmitting}`)",
        "Remove onSubmit",
        "Hide the form with CSS"
      ],
      "correctIndex": 1,
      "hint": "Disable button during pending async work."
    },
    {
      "id": "m4-pq-50",
      "prompt": "[Best Practice — Event Handling] Choose the right answer: Which event is best for submitting a form (handles both button click and Enter key)?",
      "options": [
        "`<button onClick={handleSubmit}>` only",
        "`<input onKeyDown>` only",
        "`<form onSubmit={handleSubmit}>`",
        "`<div onSubmit>`"
      ],
      "correctIndex": 2,
      "hint": "Form onSubmit handles both Enter key and Submit button clicks."
    }
  ],
  "m5": [
    {
      "id": "m5-pq-1",
      "prompt": "What is Conditional Rendering in React?",
      "options": [
        "Rendering CSS only on mobile",
        "Showing different UI elements based on state or props conditions",
        "Looping over arrays",
        "Fetching APIs"
      ],
      "correctIndex": 1,
      "hint": "Just like JS conditions, React renders UI matching current state."
    },
    {
      "id": "m5-pq-2",
      "prompt": "What does `<div>{0 && <Badge />}</div>` render on screen?",
      "options": [
        "0",
        "Nothing",
        "false",
        "<Badge />"
      ],
      "correctIndex": 0,
      "hint": "React renders the number 0! Always write `count > 0 && <Badge />`."
    },
    {
      "id": "m5-pq-3",
      "prompt": "What does returning `null` from a React component do?",
      "options": [
        "Throws a runtime error",
        "Prints the text 'null'",
        "Crashes the parent",
        "Renders nothing to the DOM cleanly"
      ],
      "correctIndex": 3,
      "hint": "Returning null is the official way to hide a component."
    },
    {
      "id": "m5-pq-4",
      "prompt": "When is the Early Return pattern best?",
      "options": [
        "Inside inline button text",
        "Inside CSS styles",
        "When handling top-level states like Loading, Error, or Unauthorized before main JSX",
        "Only in loops"
      ],
      "correctIndex": 2,
      "hint": "Early return keeps main JSX flat and easy to read."
    },
    {
      "id": "m5-pq-5",
      "prompt": "Which operator is cleanest for choosing between two inline UI branches?",
      "options": [
        "switch inside JSX",
        "Ternary operator (`isLoggedIn ? <Dashboard /> : <Login />`)",
        "while loop",
        "try/catch"
      ],
      "correctIndex": 1,
      "hint": "Ternary is a valid JS expression inside {}."
    },
    {
      "id": "m5-pq-6",
      "prompt": "How do you implement a Show/Hide toggle button with `useState`?",
      "options": [
        "const [show, setShow] = useState(false); setShow(prev => !prev);",
        "show = !show",
        "document.getElementById().style.display",
        "return false"
      ],
      "correctIndex": 0,
      "hint": "Flip the boolean state and render `{show && <Panel />}`."
    },
    {
      "id": "m5-pq-7",
      "prompt": "What does React render for `{false}`, `{null}`, and `{undefined}`?",
      "options": [
        "The words false/null/undefined",
        "Empty divs",
        "Errors",
        "Nothing at all"
      ],
      "correctIndex": 3,
      "hint": "React ignores booleans, null, and undefined."
    },
    {
      "id": "m5-pq-8",
      "prompt": "How do you fix the `{items.length && <List />}` zero-rendering bug?",
      "options": [
        "{items.length || <List />}",
        "{items.length == 0 && <List />}",
        "{items.length > 0 && <List />}",
        "{String(items.length) && <List />}"
      ],
      "correctIndex": 2,
      "hint": "Convert the left side to a true boolean."
    },
    {
      "id": "m5-pq-9",
      "prompt": "What are the 3 essential UI states for any async data screen?",
      "options": [
        "Hover, Active, Focus",
        "Loading, Empty (or Error), and Success",
        "Mount, Build, Deploy",
        "Red, Yellow, Green"
      ],
      "correctIndex": 1,
      "hint": "Handle all 3 so users never stare at a blank screen."
    },
    {
      "id": "m5-pq-10",
      "prompt": "Can you use `if / else` statements BEFORE the `return` statement of a component?",
      "options": [
        "Yes, standard JS if/else works freely outside JSX",
        "No, if/else is banned in React",
        "Only inside useEffect",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "You just cannot place raw `if` directly inside JSX {}."
    },
    {
      "id": "m5-pq-11",
      "prompt": "Why should you avoid deeply nested ternaries (`a ? b ? c : d : e`)?",
      "options": [
        "React bans nested ternaries",
        "They cause infinite loops",
        "They break Vite",
        "They are hard to read and debug; extract a helper or use early returns"
      ],
      "correctIndex": 3,
      "hint": "Readability matters for human-crafted code."
    },
    {
      "id": "m5-pq-12",
      "prompt": "What does `{!!count && <Badge />}` evaluate to when `count` is `0`?",
      "options": [
        "0",
        "true",
        "false (renders nothing)",
        "<Badge />"
      ],
      "correctIndex": 2,
      "hint": "Double bang `!!` converts 0 to boolean false."
    },
    {
      "id": "m5-pq-13",
      "prompt": "How do you conditionally render a button's text between 'Save' and 'Saving...'?",
      "options": [
        "{isSaving && 'Saving...'}",
        "{isSaving ? 'Saving...' : 'Save'}",
        "{if(isSaving) 'Saving...'}",
        "{isSaving ?? 'Save'}"
      ],
      "correctIndex": 1,
      "hint": "Ternary handles both text states cleanly."
    },
    {
      "id": "m5-pq-14",
      "prompt": "If a component returns `null`, do its parent's hooks still work normally?",
      "options": [
        "Yes, returning null only skips rendering that child's DOM output",
        "No, parent crashes",
        "Parent unmounts too",
        "All state resets"
      ],
      "correctIndex": 0,
      "hint": "Returning null is completely safe."
    },
    {
      "id": "m5-pq-15",
      "prompt": "What does `isAdmin ? <AdminPanel /> : null` do?",
      "options": [
        "Always renders null",
        "Throws error when false",
        "Prints 'null'",
        "Renders AdminPanel only when isAdmin is true, otherwise nothing"
      ],
      "correctIndex": 3,
      "hint": "Equivalent to `{isAdmin && <AdminPanel />}` when isAdmin is boolean."
    },
    {
      "id": "m5-pq-16",
      "prompt": "Which is better for rendering a fallback message when `users.length === 0`?",
      "options": [
        "Render an empty broken table",
        "Throw an exception",
        "if (users.length === 0) return <p>No users found.</p>;",
        "Hide the entire app"
      ],
      "correctIndex": 2,
      "hint": "Friendly empty states improve UX dramatically."
    },
    {
      "id": "m5-pq-17",
      "prompt": "Can you assign JSX to a variable using `if / else` and render `{content}`?",
      "options": [
        "No, variables cannot hold JSX",
        "Yes: let content = <Login />; if (user) content = <Home />; return <div>{content}</div>;",
        "Only with const",
        "Only in Redux"
      ],
      "correctIndex": 1,
      "hint": "JSX elements are regular JS values."
    },
    {
      "id": "m5-pq-18",
      "prompt": "What does `{'' && <Alert />}` render?",
      "options": [
        "Nothing (empty string is falsy and prints nothing)",
        "Alert",
        "false",
        "0"
      ],
      "correctIndex": 0,
      "hint": "Empty string renders nothing, unlike 0."
    },
    {
      "id": "m5-pq-19",
      "prompt": "How do you conditionally disable a button?",
      "options": [
        "<button disable={isLoading}>",
        "<button readonly={isLoading}>",
        "<button locked={isLoading}>",
        "<button disabled={isLoading}>Submit</button>"
      ],
      "correctIndex": 3,
      "hint": "HTML boolean attribute `disabled` takes a JS boolean."
    },
    {
      "id": "m5-pq-20",
      "prompt": "What happens if you put a Hook (`useState`) AFTER an early `if (loading) return ...`?",
      "options": [
        "Works fine",
        "Runs faster",
        "Violates Rules of Hooks and causes a React error!",
        "Skips state"
      ],
      "correctIndex": 2,
      "hint": "Always declare all Hooks at the very top BEFORE any early return!"
    },
    {
      "id": "m5-pq-21",
      "prompt": "How do you show a badge only when `status === 'pro'`?",
      "options": [
        "{status = 'pro' && <ProBadge />}",
        "{status === 'pro' && <ProBadge />}",
        "{status == 'pro' ? <ProBadge />}",
        "<ProBadge if={status} />"
      ],
      "correctIndex": 1,
      "hint": "Use strict equality `===` with `&&`."
    },
    {
      "id": "m5-pq-22",
      "prompt": "What does `{error ? <ErrorBox msg={error} /> : <SuccessBox />}` do when `error` is `''`?",
      "options": [
        "Renders <SuccessBox />",
        "Renders <ErrorBox />",
        "Renders both",
        "Renders nothing"
      ],
      "correctIndex": 0,
      "hint": "Empty string is falsy, so the ternary picks the second branch."
    },
    {
      "id": "m5-pq-23",
      "prompt": "Why use an object lookup map (`const VIEWS = { home: <Home />, about: <About /> }`)?",
      "options": [
        "Required by Vite",
        "Faster than HTML",
        "Replaces React Router",
        "Clean alternative to long if/else chains for multi-tab views"
      ],
      "correctIndex": 3,
      "hint": "Lookup maps keep multi-branch rendering super clean."
    },
    {
      "id": "m5-pq-24",
      "prompt": "What does `{isOpen && <Modal />}` do when `isOpen` switches from `true` to `false`?",
      "options": [
        "Only sets CSS display:none",
        "Keeps Modal state alive forever",
        "Unmounts <Modal /> and resets its internal state",
        "Logs a warning"
      ],
      "correctIndex": 2,
      "hint": "Conditional removal unmounts the component completely."
    },
    {
      "id": "m5-pq-25",
      "prompt": "If you want to hide a component visually while KEEPING its internal state, what should you use?",
      "options": [
        "Return null",
        "CSS visibility/display toggle instead of unmounting",
        "Delete state",
        "Change key"
      ],
      "correctIndex": 1,
      "hint": "Unmounting destroys state; CSS hiding preserves it."
    },
    {
      "id": "m5-pq-26",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: What is Conditional Rendering in React?",
      "options": [
        "Rendering CSS only on mobile",
        "Looping over arrays",
        "Showing different UI elements based on state or props conditions",
        "Fetching APIs"
      ],
      "correctIndex": 2,
      "hint": "Just like JS conditions, React renders UI matching current state."
    },
    {
      "id": "m5-pq-27",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: What does `<div>{0 && <Badge />}</div>` render on screen?",
      "options": [
        "Nothing",
        "false",
        "<Badge />",
        "0"
      ],
      "correctIndex": 3,
      "hint": "React renders the number 0! Always write `count > 0 && <Badge />`."
    },
    {
      "id": "m5-pq-28",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: What does returning `null` from a React component do?",
      "options": [
        "Renders nothing to the DOM cleanly",
        "Throws a runtime error",
        "Prints the text 'null'",
        "Crashes the parent"
      ],
      "correctIndex": 0,
      "hint": "Returning null is the official way to hide a component."
    },
    {
      "id": "m5-pq-29",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, When is the Early Return pattern best?",
      "options": [
        "Inside inline button text",
        "When handling top-level states like Loading, Error, or Unauthorized before main JSX",
        "Inside CSS styles",
        "Only in loops"
      ],
      "correctIndex": 1,
      "hint": "Early return keeps main JSX flat and easy to read."
    },
    {
      "id": "m5-pq-30",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: Which operator is cleanest for choosing between two inline UI branches?",
      "options": [
        "switch inside JSX",
        "while loop",
        "Ternary operator (`isLoggedIn ? <Dashboard /> : <Login />`)",
        "try/catch"
      ],
      "correctIndex": 2,
      "hint": "Ternary is a valid JS expression inside {}."
    },
    {
      "id": "m5-pq-31",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: How do you implement a Show/Hide toggle button with `useState`?",
      "options": [
        "show = !show",
        "document.getElementById().style.display",
        "return false",
        "const [show, setShow] = useState(false); setShow(prev => !prev);"
      ],
      "correctIndex": 3,
      "hint": "Flip the boolean state and render `{show && <Panel />}`."
    },
    {
      "id": "m5-pq-32",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: What does React render for `{false}`, `{null}`, and `{undefined}`?",
      "options": [
        "Nothing at all",
        "The words false/null/undefined",
        "Empty divs",
        "Errors"
      ],
      "correctIndex": 0,
      "hint": "React ignores booleans, null, and undefined."
    },
    {
      "id": "m5-pq-33",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, How do you fix the `{items.length && <List />}` zero-rendering bug?",
      "options": [
        "{items.length || <List />}",
        "{items.length > 0 && <List />}",
        "{items.length == 0 && <List />}",
        "{String(items.length) && <List />}"
      ],
      "correctIndex": 1,
      "hint": "Convert the left side to a true boolean."
    },
    {
      "id": "m5-pq-34",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: What are the 3 essential UI states for any async data screen?",
      "options": [
        "Hover, Active, Focus",
        "Mount, Build, Deploy",
        "Loading, Empty (or Error), and Success",
        "Red, Yellow, Green"
      ],
      "correctIndex": 2,
      "hint": "Handle all 3 so users never stare at a blank screen."
    },
    {
      "id": "m5-pq-35",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: Can you use `if / else` statements BEFORE the `return` statement of a component?",
      "options": [
        "No, if/else is banned in React",
        "Only inside useEffect",
        "Only with Fragments",
        "Yes, standard JS if/else works freely outside JSX"
      ],
      "correctIndex": 3,
      "hint": "You just cannot place raw `if` directly inside JSX {}."
    },
    {
      "id": "m5-pq-36",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: Why should you avoid deeply nested ternaries (`a ? b ? c : d : e`)?",
      "options": [
        "They are hard to read and debug; extract a helper or use early returns",
        "React bans nested ternaries",
        "They cause infinite loops",
        "They break Vite"
      ],
      "correctIndex": 0,
      "hint": "Readability matters for human-crafted code."
    },
    {
      "id": "m5-pq-37",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, What does `{!!count && <Badge />}` evaluate to when `count` is `0`?",
      "options": [
        "0",
        "false (renders nothing)",
        "true",
        "<Badge />"
      ],
      "correctIndex": 1,
      "hint": "Double bang `!!` converts 0 to boolean false."
    },
    {
      "id": "m5-pq-38",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: How do you conditionally render a button's text between 'Save' and 'Saving...'?",
      "options": [
        "{isSaving && 'Saving...'}",
        "{if(isSaving) 'Saving...'}",
        "{isSaving ? 'Saving...' : 'Save'}",
        "{isSaving ?? 'Save'}"
      ],
      "correctIndex": 2,
      "hint": "Ternary handles both text states cleanly."
    },
    {
      "id": "m5-pq-39",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: If a component returns `null`, do its parent's hooks still work normally?",
      "options": [
        "No, parent crashes",
        "Parent unmounts too",
        "All state resets",
        "Yes, returning null only skips rendering that child's DOM output"
      ],
      "correctIndex": 3,
      "hint": "Returning null is completely safe."
    },
    {
      "id": "m5-pq-40",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: What does `isAdmin ? <AdminPanel /> : null` do?",
      "options": [
        "Renders AdminPanel only when isAdmin is true, otherwise nothing",
        "Always renders null",
        "Throws error when false",
        "Prints 'null'"
      ],
      "correctIndex": 0,
      "hint": "Equivalent to `{isAdmin && <AdminPanel />}` when isAdmin is boolean."
    },
    {
      "id": "m5-pq-41",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, Which is better for rendering a fallback message when `users.length === 0`?",
      "options": [
        "Render an empty broken table",
        "if (users.length === 0) return <p>No users found.</p>;",
        "Throw an exception",
        "Hide the entire app"
      ],
      "correctIndex": 1,
      "hint": "Friendly empty states improve UX dramatically."
    },
    {
      "id": "m5-pq-42",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: Can you assign JSX to a variable using `if / else` and render `{content}`?",
      "options": [
        "No, variables cannot hold JSX",
        "Only with const",
        "Yes: let content = <Login />; if (user) content = <Home />; return <div>{content}</div>;",
        "Only in Redux"
      ],
      "correctIndex": 2,
      "hint": "JSX elements are regular JS values."
    },
    {
      "id": "m5-pq-43",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: What does `{'' && <Alert />}` render?",
      "options": [
        "Alert",
        "false",
        "0",
        "Nothing (empty string is falsy and prints nothing)"
      ],
      "correctIndex": 3,
      "hint": "Empty string renders nothing, unlike 0."
    },
    {
      "id": "m5-pq-44",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: How do you conditionally disable a button?",
      "options": [
        "<button disabled={isLoading}>Submit</button>",
        "<button disable={isLoading}>",
        "<button readonly={isLoading}>",
        "<button locked={isLoading}>"
      ],
      "correctIndex": 0,
      "hint": "HTML boolean attribute `disabled` takes a JS boolean."
    },
    {
      "id": "m5-pq-45",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, What happens if you put a Hook (`useState`) AFTER an early `if (loading) return ...`?",
      "options": [
        "Works fine",
        "Violates Rules of Hooks and causes a React error!",
        "Runs faster",
        "Skips state"
      ],
      "correctIndex": 1,
      "hint": "Always declare all Hooks at the very top BEFORE any early return!"
    },
    {
      "id": "m5-pq-46",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: How do you show a badge only when `status === 'pro'`?",
      "options": [
        "{status = 'pro' && <ProBadge />}",
        "{status == 'pro' ? <ProBadge />}",
        "{status === 'pro' && <ProBadge />}",
        "<ProBadge if={status} />"
      ],
      "correctIndex": 2,
      "hint": "Use strict equality `===` with `&&`."
    },
    {
      "id": "m5-pq-47",
      "prompt": "[Quick Check — Conditional Rendering] Verify your understanding: What does `{error ? <ErrorBox msg={error} /> : <SuccessBox />}` do when `error` is `''`?",
      "options": [
        "Renders <ErrorBox />",
        "Renders both",
        "Renders nothing",
        "Renders <SuccessBox />"
      ],
      "correctIndex": 3,
      "hint": "Empty string is falsy, so the ternary picks the second branch."
    },
    {
      "id": "m5-pq-48",
      "prompt": "[Code Review — Conditional Rendering] Which statement is TRUE regarding: Why use an object lookup map (`const VIEWS = { home: <Home />, about: <About /> }`)?",
      "options": [
        "Clean alternative to long if/else chains for multi-tab views",
        "Required by Vite",
        "Faster than HTML",
        "Replaces React Router"
      ],
      "correctIndex": 0,
      "hint": "Lookup maps keep multi-branch rendering super clean."
    },
    {
      "id": "m5-pq-49",
      "prompt": "[Real-World Debug — Conditional Rendering] During a project build, What does `{isOpen && <Modal />}` do when `isOpen` switches from `true` to `false`?",
      "options": [
        "Only sets CSS display:none",
        "Unmounts <Modal /> and resets its internal state",
        "Keeps Modal state alive forever",
        "Logs a warning"
      ],
      "correctIndex": 1,
      "hint": "Conditional removal unmounts the component completely."
    },
    {
      "id": "m5-pq-50",
      "prompt": "[Best Practice — Conditional Rendering] Choose the right answer: If you want to hide a component visually while KEEPING its internal state, what should you use?",
      "options": [
        "Return null",
        "Delete state",
        "CSS visibility/display toggle instead of unmounting",
        "Change key"
      ],
      "correctIndex": 2,
      "hint": "Unmounting destroys state; CSS hiding preserves it."
    }
  ],
  "m6": [
    {
      "id": "m6-pq-1",
      "prompt": "Which array method is standard for rendering a list of items in React?",
      "options": [
        "forEach()",
        "filter()",
        "map()",
        "push()"
      ],
      "correctIndex": 2,
      "hint": "map() returns a new array of JSX elements."
    },
    {
      "id": "m6-pq-2",
      "prompt": "Why does React require a unique `key` prop on list items?",
      "options": [
        "To style CSS rows",
        "So React can identify which items changed, were added, or removed cleanly",
        "To sort items automatically",
        "To encrypt IDs"
      ],
      "correctIndex": 1,
      "hint": "Keys act as permanent name-tags during reconciliation."
    },
    {
      "id": "m6-pq-3",
      "prompt": "Why is using array `index` as a `key` risky in editable lists?",
      "options": [
        "Deleting or reordering shifts indices and mixes up component state",
        "Indices are not numbers",
        "React bans numbers as keys",
        "map() doesn't provide index"
      ],
      "correctIndex": 0,
      "hint": "Use stable unique IDs like `item.id` instead."
    },
    {
      "id": "m6-pq-4",
      "prompt": "Why does `items.map(x => { <li key={x.id}>{x.name}</li> })` render nothing?",
      "options": [
        "key is invalid on li",
        "map() is broken",
        "Strings can't be rendered",
        "Curly braces {} require an explicit `return` statement (or use parentheses `()`)"
      ],
      "correctIndex": 3,
      "hint": "Arrow functions with `{}` need `return`."
    },
    {
      "id": "m6-pq-5",
      "prompt": "What is the safe way to generate a unique ID for a new client-side list item?",
      "options": [
        "Math.random() during render",
        "array.length",
        "crypto.randomUUID()",
        "Date.now() inside key prop"
      ],
      "correctIndex": 2,
      "hint": "Generate the ID once when creating the item, never inside JSX key={...}."
    },
    {
      "id": "m6-pq-6",
      "prompt": "Why is `key={Math.random()}` inside JSX a major bug?",
      "options": [
        "Math.random() returns strings",
        "Every render creates a brand new key, unmounting and destroying state every time",
        "React only accepts integers",
        "It freezes the browser"
      ],
      "correctIndex": 1,
      "hint": "Keys must remain stable across renders."
    },
    {
      "id": "m6-pq-7",
      "prompt": "What happens when you call `items.sort()` directly on a React state array?",
      "options": [
        "It mutates the original state array in place!",
        "It returns a safe new copy",
        "It sorts numbers accurately",
        "It triggers two renders"
      ],
      "correctIndex": 0,
      "hint": "Always copy first: `[...items].sort(...)` or `items.toSorted(...)`."
    },
    {
      "id": "m6-pq-8",
      "prompt": "What does `[1, 10, 9].sort()` return in JavaScript without a comparator?",
      "options": [
        "[1, 9, 10]",
        "[10, 9, 1]",
        "Throws error",
        "[1, 10, 9] (alphabetical string sort!)"
      ],
      "correctIndex": 3,
      "hint": "Pass `(a, b) => a - b` for numeric sorting."
    },
    {
      "id": "m6-pq-9",
      "prompt": "How do you sort strings alphabetically in a locale-safe way?",
      "options": [
        "arr.sort((a, b) => a - b)",
        "arr.reverse()",
        "[...arr].sort((a, b) => a.name.localeCompare(b.name))",
        "arr.filter()"
      ],
      "correctIndex": 2,
      "hint": "localeCompare handles case and accents cleanly."
    },
    {
      "id": "m6-pq-10",
      "prompt": "Where must the `key` prop be placed when rendering a list of `<UserRow />` components?",
      "options": [
        "On the `<div>` inside UserRow.jsx",
        "Directly on `<UserRow key={user.id} />` inside `.map()`",
        "On the parent `<ul>`",
        "On both"
      ],
      "correctIndex": 1,
      "hint": "Keys belong on the outermost element returned by `.map()`."
    },
    {
      "id": "m6-pq-11",
      "prompt": "Can a child component read `props.key` inside its function body?",
      "options": [
        "No — `props.key` is always `undefined`; pass `id={item.id}` separately if needed",
        "Yes, it returns the key string",
        "Only in React 19",
        "Only in class components"
      ],
      "correctIndex": 0,
      "hint": "React reserves `key` for itself and does not forward it in props."
    },
    {
      "id": "m6-pq-12",
      "prompt": "How do you put a `key` on a Fragment when a list item returns two sibling elements?",
      "options": [
        "< key={item.id}>...</>",
        "<div key={item.id}> only",
        "Keys aren't needed on Fragments",
        "<Fragment key={item.id}>...</Fragment>"
      ],
      "correctIndex": 3,
      "hint": "Import Fragment from 'react' to pass key."
    },
    {
      "id": "m6-pq-13",
      "prompt": "What cool trick happens when you change a component's `key` prop (e.g., `<Chat key={userId} />`)?",
      "options": [
        "Nothing changes",
        "It throws a warning",
        "React unmounts the old instance and mounts a fresh one with reset state",
        "It merges both states"
      ],
      "correctIndex": 2,
      "hint": "Changing key is the cleanest way to reset child state."
    },
    {
      "id": "m6-pq-14",
      "prompt": "Do keys need to be globally unique across the entire app?",
      "options": [
        "Yes, globally across all pages",
        "No, only unique among sibling elements in the same list",
        "Yes, across all databases",
        "Only unique per browser tab"
      ],
      "correctIndex": 1,
      "hint": "Two separate lists can safely reuse the same keys."
    },
    {
      "id": "m6-pq-15",
      "prompt": "How do you combine search filtering and rendering a list?",
      "options": [
        "items.filter(x => x.name.toLowerCase().includes(q.toLowerCase())).map(x => <Row key={x.id} ... />)",
        "items.map().filter()",
        "items.find().map()",
        "items.reduce()"
      ],
      "correctIndex": 0,
      "hint": "Filter first, then map the matching items."
    },
    {
      "id": "m6-pq-16",
      "prompt": "After filtering a list, should you switch from `key={item.id}` to `key={index}`?",
      "options": [
        "Yes, index is faster after filter",
        "Remove keys after filter",
        "Use key={q}",
        "No! Always keep `key={item.id}` because the key belongs to the data item"
      ],
      "correctIndex": 3,
      "hint": "Stable IDs preserve state across filter changes."
    },
    {
      "id": "m6-pq-17",
      "prompt": "What warning appears in the console if you forget `key` in a `.map()` list?",
      "options": [
        "SyntaxError: missing key",
        "Uncaught ReferenceError",
        "Each child in a list should have a unique 'key' prop",
        "No warning appears"
      ],
      "correctIndex": 2,
      "hint": "React warns in development whenever keys are missing."
    },
    {
      "id": "m6-pq-18",
      "prompt": "Why doesn't `forEach()` work inside JSX `{items.forEach(...)}`?",
      "options": [
        "forEach() mutates JSX",
        "forEach() always returns `undefined` instead of an array of elements",
        "React blocks forEach()",
        "forEach() is async"
      ],
      "correctIndex": 1,
      "hint": "Always use `.map()` to return JSX elements."
    },
    {
      "id": "m6-pq-19",
      "prompt": "How do you sort numbers in descending order safely?",
      "options": [
        "[...nums].sort((a, b) => b - a)",
        "nums.sort((a, b) => a - b)",
        "nums.sort()",
        "[...nums].filter()"
      ],
      "correctIndex": 0,
      "hint": "`b - a` puts larger numbers first."
    },
    {
      "id": "m6-pq-20",
      "prompt": "What is ES2023's non-mutating alternative to `.sort()`?",
      "options": [
        "safeSort()",
        "copySort()",
        "pureSort()",
        "toSorted()"
      ],
      "correctIndex": 3,
      "hint": "`items.toSorted(...)` returns a new sorted array without mutating."
    },
    {
      "id": "m6-pq-21",
      "prompt": "When IS using `index` as a key acceptable?",
      "options": [
        "Always",
        "Whenever items have forms",
        "Only when the list is 100% static, never reordered, filtered, or edited, and has no IDs",
        "When deleting items"
      ],
      "correctIndex": 2,
      "hint": "Static read-only lists with no state are the only exception."
    },
    {
      "id": "m6-pq-22",
      "prompt": "If two siblings share the same `key='1'`, what happens?",
      "options": [
        "React auto-renames the second key",
        "React logs a duplicate key warning and can render/update rows incorrectly",
        "Nothing happens",
        "Vite fixes it"
      ],
      "correctIndex": 1,
      "hint": "Duplicate keys break reconciliation."
    },
    {
      "id": "m6-pq-23",
      "prompt": "How do you render a friendly message if a filtered list has 0 matches?",
      "options": [
        "{filtered.length === 0 ? <p>No matches</p> : filtered.map(...)}",
        "{filtered.map(...) || <p>No matches</p>}",
        "filtered.ifEmpty()",
        "try { filtered.map() }"
      ],
      "correctIndex": 0,
      "hint": "An empty array `[]` is truthy in JS, so check `.length === 0`."
    },
    {
      "id": "m6-pq-24",
      "prompt": "Should you mutate objects inside `.map()` while rendering?",
      "options": [
        "Yes, to save memory",
        "Only for prices",
        "Only for IDs",
        "No, keep rendering pure and read-only"
      ],
      "correctIndex": 3,
      "hint": "Never mutate state during render."
    },
    {
      "id": "m6-pq-25",
      "prompt": "What does `items.slice(0, 5).map(...)` render?",
      "options": [
        "Deletes items after index 5",
        "Throws error if < 5 items",
        "Only the first 5 items without mutating `items`",
        "Reverses the array"
      ],
      "correctIndex": 2,
      "hint": "slice() returns a shallow slice safely."
    },
    {
      "id": "m6-pq-26",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: Which array method is standard for rendering a list of items in React?",
      "options": [
        "forEach()",
        "filter()",
        "map()",
        "push()"
      ],
      "correctIndex": 2,
      "hint": "map() returns a new array of JSX elements."
    },
    {
      "id": "m6-pq-27",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: Why does React require a unique `key` prop on list items?",
      "options": [
        "To style CSS rows",
        "To sort items automatically",
        "To encrypt IDs",
        "So React can identify which items changed, were added, or removed cleanly"
      ],
      "correctIndex": 3,
      "hint": "Keys act as permanent name-tags during reconciliation."
    },
    {
      "id": "m6-pq-28",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: Why is using array `index` as a `key` risky in editable lists?",
      "options": [
        "Deleting or reordering shifts indices and mixes up component state",
        "Indices are not numbers",
        "React bans numbers as keys",
        "map() doesn't provide index"
      ],
      "correctIndex": 0,
      "hint": "Use stable unique IDs like `item.id` instead."
    },
    {
      "id": "m6-pq-29",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, Why does `items.map(x => { <li key={x.id}>{x.name}</li> })` render nothing?",
      "options": [
        "key is invalid on li",
        "Curly braces {} require an explicit `return` statement (or use parentheses `()`)",
        "map() is broken",
        "Strings can't be rendered"
      ],
      "correctIndex": 1,
      "hint": "Arrow functions with `{}` need `return`."
    },
    {
      "id": "m6-pq-30",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: What is the safe way to generate a unique ID for a new client-side list item?",
      "options": [
        "Math.random() during render",
        "array.length",
        "crypto.randomUUID()",
        "Date.now() inside key prop"
      ],
      "correctIndex": 2,
      "hint": "Generate the ID once when creating the item, never inside JSX key={...}."
    },
    {
      "id": "m6-pq-31",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: Why is `key={Math.random()}` inside JSX a major bug?",
      "options": [
        "Math.random() returns strings",
        "React only accepts integers",
        "It freezes the browser",
        "Every render creates a brand new key, unmounting and destroying state every time"
      ],
      "correctIndex": 3,
      "hint": "Keys must remain stable across renders."
    },
    {
      "id": "m6-pq-32",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: What happens when you call `items.sort()` directly on a React state array?",
      "options": [
        "It mutates the original state array in place!",
        "It returns a safe new copy",
        "It sorts numbers accurately",
        "It triggers two renders"
      ],
      "correctIndex": 0,
      "hint": "Always copy first: `[...items].sort(...)` or `items.toSorted(...)`."
    },
    {
      "id": "m6-pq-33",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, What does `[1, 10, 9].sort()` return in JavaScript without a comparator?",
      "options": [
        "[1, 9, 10]",
        "[1, 10, 9] (alphabetical string sort!)",
        "[10, 9, 1]",
        "Throws error"
      ],
      "correctIndex": 1,
      "hint": "Pass `(a, b) => a - b` for numeric sorting."
    },
    {
      "id": "m6-pq-34",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: How do you sort strings alphabetically in a locale-safe way?",
      "options": [
        "arr.sort((a, b) => a - b)",
        "arr.reverse()",
        "[...arr].sort((a, b) => a.name.localeCompare(b.name))",
        "arr.filter()"
      ],
      "correctIndex": 2,
      "hint": "localeCompare handles case and accents cleanly."
    },
    {
      "id": "m6-pq-35",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: Where must the `key` prop be placed when rendering a list of `<UserRow />` components?",
      "options": [
        "On the `<div>` inside UserRow.jsx",
        "On the parent `<ul>`",
        "On both",
        "Directly on `<UserRow key={user.id} />` inside `.map()`"
      ],
      "correctIndex": 3,
      "hint": "Keys belong on the outermost element returned by `.map()`."
    },
    {
      "id": "m6-pq-36",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: Can a child component read `props.key` inside its function body?",
      "options": [
        "No — `props.key` is always `undefined`; pass `id={item.id}` separately if needed",
        "Yes, it returns the key string",
        "Only in React 19",
        "Only in class components"
      ],
      "correctIndex": 0,
      "hint": "React reserves `key` for itself and does not forward it in props."
    },
    {
      "id": "m6-pq-37",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, How do you put a `key` on a Fragment when a list item returns two sibling elements?",
      "options": [
        "< key={item.id}>...</>",
        "<Fragment key={item.id}>...</Fragment>",
        "<div key={item.id}> only",
        "Keys aren't needed on Fragments"
      ],
      "correctIndex": 1,
      "hint": "Import Fragment from 'react' to pass key."
    },
    {
      "id": "m6-pq-38",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: What cool trick happens when you change a component's `key` prop (e.g., `<Chat key={userId} />`)?",
      "options": [
        "Nothing changes",
        "It throws a warning",
        "React unmounts the old instance and mounts a fresh one with reset state",
        "It merges both states"
      ],
      "correctIndex": 2,
      "hint": "Changing key is the cleanest way to reset child state."
    },
    {
      "id": "m6-pq-39",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: Do keys need to be globally unique across the entire app?",
      "options": [
        "Yes, globally across all pages",
        "Yes, across all databases",
        "Only unique per browser tab",
        "No, only unique among sibling elements in the same list"
      ],
      "correctIndex": 3,
      "hint": "Two separate lists can safely reuse the same keys."
    },
    {
      "id": "m6-pq-40",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: How do you combine search filtering and rendering a list?",
      "options": [
        "items.filter(x => x.name.toLowerCase().includes(q.toLowerCase())).map(x => <Row key={x.id} ... />)",
        "items.map().filter()",
        "items.find().map()",
        "items.reduce()"
      ],
      "correctIndex": 0,
      "hint": "Filter first, then map the matching items."
    },
    {
      "id": "m6-pq-41",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, After filtering a list, should you switch from `key={item.id}` to `key={index}`?",
      "options": [
        "Yes, index is faster after filter",
        "No! Always keep `key={item.id}` because the key belongs to the data item",
        "Remove keys after filter",
        "Use key={q}"
      ],
      "correctIndex": 1,
      "hint": "Stable IDs preserve state across filter changes."
    },
    {
      "id": "m6-pq-42",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: What warning appears in the console if you forget `key` in a `.map()` list?",
      "options": [
        "SyntaxError: missing key",
        "Uncaught ReferenceError",
        "Each child in a list should have a unique 'key' prop",
        "No warning appears"
      ],
      "correctIndex": 2,
      "hint": "React warns in development whenever keys are missing."
    },
    {
      "id": "m6-pq-43",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: Why doesn't `forEach()` work inside JSX `{items.forEach(...)}`?",
      "options": [
        "forEach() mutates JSX",
        "React blocks forEach()",
        "forEach() is async",
        "forEach() always returns `undefined` instead of an array of elements"
      ],
      "correctIndex": 3,
      "hint": "Always use `.map()` to return JSX elements."
    },
    {
      "id": "m6-pq-44",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: How do you sort numbers in descending order safely?",
      "options": [
        "[...nums].sort((a, b) => b - a)",
        "nums.sort((a, b) => a - b)",
        "nums.sort()",
        "[...nums].filter()"
      ],
      "correctIndex": 0,
      "hint": "`b - a` puts larger numbers first."
    },
    {
      "id": "m6-pq-45",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, What is ES2023's non-mutating alternative to `.sort()`?",
      "options": [
        "safeSort()",
        "toSorted()",
        "copySort()",
        "pureSort()"
      ],
      "correctIndex": 1,
      "hint": "`items.toSorted(...)` returns a new sorted array without mutating."
    },
    {
      "id": "m6-pq-46",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: When IS using `index` as a key acceptable?",
      "options": [
        "Always",
        "Whenever items have forms",
        "Only when the list is 100% static, never reordered, filtered, or edited, and has no IDs",
        "When deleting items"
      ],
      "correctIndex": 2,
      "hint": "Static read-only lists with no state are the only exception."
    },
    {
      "id": "m6-pq-47",
      "prompt": "[Quick Check — Lists & Keys] Verify your understanding: If two siblings share the same `key='1'`, what happens?",
      "options": [
        "React auto-renames the second key",
        "Nothing happens",
        "Vite fixes it",
        "React logs a duplicate key warning and can render/update rows incorrectly"
      ],
      "correctIndex": 3,
      "hint": "Duplicate keys break reconciliation."
    },
    {
      "id": "m6-pq-48",
      "prompt": "[Code Review — Lists & Keys] Which statement is TRUE regarding: How do you render a friendly message if a filtered list has 0 matches?",
      "options": [
        "{filtered.length === 0 ? <p>No matches</p> : filtered.map(...)}",
        "{filtered.map(...) || <p>No matches</p>}",
        "filtered.ifEmpty()",
        "try { filtered.map() }"
      ],
      "correctIndex": 0,
      "hint": "An empty array `[]` is truthy in JS, so check `.length === 0`."
    },
    {
      "id": "m6-pq-49",
      "prompt": "[Real-World Debug — Lists & Keys] During a project build, Should you mutate objects inside `.map()` while rendering?",
      "options": [
        "Yes, to save memory",
        "No, keep rendering pure and read-only",
        "Only for prices",
        "Only for IDs"
      ],
      "correctIndex": 1,
      "hint": "Never mutate state during render."
    },
    {
      "id": "m6-pq-50",
      "prompt": "[Best Practice — Lists & Keys] Choose the right answer: What does `items.slice(0, 5).map(...)` render?",
      "options": [
        "Deletes items after index 5",
        "Throws error if < 5 items",
        "Only the first 5 items without mutating `items`",
        "Reverses the array"
      ],
      "correctIndex": 2,
      "hint": "slice() returns a shallow slice safely."
    }
  ],
  "m7": [
    {
      "id": "m7-pq-1",
      "prompt": "What defines a Controlled Component in React forms?",
      "options": [
        "It uses `defaultValue` and `useRef`",
        "It has no onChange handler",
        "It submits without JS",
        "Its value is stored in React state (`value` + `onChange`)"
      ],
      "correctIndex": 3,
      "hint": "React state is the single source of truth for controlled inputs."
    },
    {
      "id": "m7-pq-2",
      "prompt": "How do you read the checked state of a `<input type='checkbox' />`?",
      "options": [
        "e.target.value",
        "e.target.selected",
        "e.target.checked",
        "e.target.isChecked"
      ],
      "correctIndex": 2,
      "hint": "Checkboxes use the boolean `checked` property."
    },
    {
      "id": "m7-pq-3",
      "prompt": "How do you handle multiple form inputs with ONE `handleChange` function?",
      "options": [
        "Create 10 separate functions",
        "Use `name` attributes and `[name]: type === 'checkbox' ? checked : value`",
        "Use document.querySelectorAll",
        "Use eval()"
      ],
      "correctIndex": 1,
      "hint": "Computed property `[name]` dynamically updates the matching state key."
    },
    {
      "id": "m7-pq-4",
      "prompt": "Why must you initialize controlled text input state as `''` instead of `undefined`?",
      "options": [
        "Starting as undefined triggers the 'uncontrolled to controlled' React warning",
        "useState forbids undefined",
        "Inputs show the word 'undefined'",
        "Forms won't submit"
      ],
      "correctIndex": 0,
      "hint": "Always initialize controlled strings to `''`."
    },
    {
      "id": "m7-pq-5",
      "prompt": "What does `e.preventDefault()` do inside `handleSubmit(e)`?",
      "options": [
        "Clears the form fields",
        "Validates email syntax",
        "Sends data to server",
        "Prevents the browser's default full-page reload on form submit"
      ],
      "correctIndex": 3,
      "hint": "Essential for SPA React forms."
    },
    {
      "id": "m7-pq-6",
      "prompt": "How do you access an uploaded file from `<input type='file' onChange={...} />`?",
      "options": [
        "e.target.value",
        "e.target.file",
        "e.target.files[0]",
        "e.data.file"
      ],
      "correctIndex": 2,
      "hint": "File inputs are always uncontrolled; read `e.target.files[0]`."
    },
    {
      "id": "m7-pq-7",
      "prompt": "How do you create a temporary browser preview URL for an uploaded image file?",
      "options": [
        "file.toURL()",
        "URL.createObjectURL(file)",
        "JSON.stringify(file)",
        "window.preview(file)"
      ],
      "correctIndex": 1,
      "hint": "Remember to revoke it with URL.revokeObjectURL() when done."
    },
    {
      "id": "m7-pq-8",
      "prompt": "Why is React Hook Form popular for large production forms?",
      "options": [
        "It minimizes re-renders using uncontrolled refs under the hood while giving clean validation",
        "It replaces React completely",
        "It only works with class components",
        "It requires Redux"
      ],
      "correctIndex": 0,
      "hint": "Great performance and tiny boilerplate."
    },
    {
      "id": "m7-pq-9",
      "prompt": "Which hook from `react-hook-form` initializes a form?",
      "options": [
        "useHookForm()",
        "createForm()",
        "useFields()",
        "useForm()"
      ],
      "correctIndex": 3,
      "hint": "Returns register, handleSubmit, formState: { errors }, etc."
    },
    {
      "id": "m7-pq-10",
      "prompt": "What does `{...register('email')}` do in React Hook Form?",
      "options": [
        "Sends email to backend",
        "Creates a new useState",
        "Connects the input's name, ref, onChange, and onBlur to React Hook Form",
        "Styles the input"
      ],
      "correctIndex": 2,
      "hint": "Spreads the necessary input props automatically."
    },
    {
      "id": "m7-pq-11",
      "prompt": "What is Zod used for in React forms?",
      "options": [
        "Styling CSS buttons",
        "Declarative schema-based data validation (with great TypeScript/JS ergonomics)",
        "Routing between pages",
        "Fetching APIs"
      ],
      "correctIndex": 1,
      "hint": "Define rules once with `z.object({ ... })`."
    },
    {
      "id": "m7-pq-12",
      "prompt": "What does `z.coerce.number()` do in a Zod schema?",
      "options": [
        "Converts HTML input string values like '21' into number 21 before validating",
        "Rounds decimals",
        "Rejects all numbers",
        "Formats currency"
      ],
      "correctIndex": 0,
      "hint": "HTML inputs always emit strings, so coerce is super handy."
    },
    {
      "id": "m7-pq-13",
      "prompt": "How do you validate that `password` and `confirmPassword` match in Zod?",
      "options": [
        "Use z.match()",
        "Use z.equals()",
        "Zod cannot compare two fields",
        "Use `.refine(data => data.password === data.confirmPassword, { path: ['confirmPassword'] })`"
      ],
      "correctIndex": 3,
      "hint": ".refine() supports cross-field validation cleanly."
    },
    {
      "id": "m7-pq-14",
      "prompt": "Which resolver connects a Zod schema to React Hook Form?",
      "options": [
        "z.connect(useForm)",
        "rhfZod()",
        "zodResolver(schema) from @hookform/resolvers/zod",
        "schemaResolver()"
      ],
      "correctIndex": 2,
      "hint": "Pass `resolver: zodResolver(schema)` into `useForm()`."
    },
    {
      "id": "m7-pq-15",
      "prompt": "How do you control a `<select>` dropdown in React?",
      "options": [
        "Put `selected` on `<option>` manually",
        "Pass `value={selected}` and `onChange={e => setSelected(e.target.value)}` on `<select>`",
        "Use `checked` on `<select>`",
        "Select cannot be controlled"
      ],
      "correctIndex": 1,
      "hint": "React uses `value` on the `<select>` tag itself."
    },
    {
      "id": "m7-pq-16",
      "prompt": "How do you control a group of `<input type='radio' />` buttons?",
      "options": [
        "Give them the same `name`, and set `checked={plan === 'pro'}`",
        "Use `value` only without `checked`",
        "Wrap in `<radio-group>`",
        "Use `id` as state"
      ],
      "correctIndex": 0,
      "hint": "Compare state against each radio's value in `checked`."
    },
    {
      "id": "m7-pq-17",
      "prompt": "What happens if you pass `value={name}` to an input WITHOUT an `onChange` handler?",
      "options": [
        "It works normally",
        "It auto-creates state",
        "It deletes the input",
        "The input becomes read-only (typing does nothing) and React logs a warning"
      ],
      "correctIndex": 3,
      "hint": "Controlled inputs always need both value and onChange (or readOnly)."
    },
    {
      "id": "m7-pq-18",
      "prompt": "What does `new FormData(e.currentTarget)` allow you to do?",
      "options": [
        "Encrypt passwords",
        "Style form labels",
        "Read all named form fields easily on submit without useState for every input",
        "Validate Zod schemas automatically"
      ],
      "correctIndex": 2,
      "hint": "Great for simple uncontrolled forms."
    },
    {
      "id": "m7-pq-19",
      "prompt": "How do you allow selecting multiple files in `<input type='file' />`?",
      "options": [
        "Add `count={5}`",
        "Add the `multiple` attribute and use `Array.from(e.target.files)`",
        "Use `type='files'`",
        "Not supported in React"
      ],
      "correctIndex": 1,
      "hint": "`multiple` enables multi-file selection."
    },
    {
      "id": "m7-pq-20",
      "prompt": "How do you check an uploaded file's size is under 2 MB?",
      "options": [
        "if (file.size > 2 * 1024 * 1024) { ... }",
        "if (file.length > 2)",
        "if (file.mb > 2)",
        "if (file.weight > 2000)"
      ],
      "correctIndex": 0,
      "hint": "`file.size` is measured in bytes."
    },
    {
      "id": "m7-pq-21",
      "prompt": "What does `schema.safeParse(data)` return in Zod?",
      "options": [
        "Throws an uncaught error",
        "Returns true/false only",
        "Returns a Promise",
        "`{ success: true, data }` or `{ success: false, error }` without throwing"
      ],
      "correctIndex": 3,
      "hint": "safeParse avoids needing try/catch."
    },
    {
      "id": "m7-pq-22",
      "prompt": "In React, how does `<textarea>` differ from plain HTML?",
      "options": [
        "React has no textarea",
        "Use `innerText` prop",
        "React `<textarea>` uses a `value` prop instead of children text",
        "Use `content` prop"
      ],
      "correctIndex": 2,
      "hint": "Consistent with `<input value={...} />`."
    },
    {
      "id": "m7-pq-23",
      "prompt": "How do you reset a React Hook Form after successful submit?",
      "options": [
        "Reload the page",
        "Call `reset()` returned by `useForm()`",
        "Set form = null",
        "Call clearAll()"
      ],
      "correctIndex": 1,
      "hint": "useForm provides a built-in reset() helper."
    },
    {
      "id": "m7-pq-24",
      "prompt": "Why should you validate forms on BOTH frontend and backend?",
      "options": [
        "Frontend gives instant UX feedback; backend enforces real security",
        "Frontend alone is 100% secure",
        "Backend cannot validate JSON",
        "Only for styling"
      ],
      "correctIndex": 0,
      "hint": "Never trust client-only validation for security."
    },
    {
      "id": "m7-pq-25",
      "prompt": "How do you manage a multi-checkbox array (e.g., skills) in state?",
      "options": [
        "Store as a single boolean",
        "Use radio buttons",
        "Mutate array with push()",
        "Add value if checked, filter it out if unchecked"
      ],
      "correctIndex": 3,
      "hint": "Toggle membership immutably with spread and filter."
    },
    {
      "id": "m7-pq-26",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: What defines a Controlled Component in React forms?",
      "options": [
        "It uses `defaultValue` and `useRef`",
        "It has no onChange handler",
        "Its value is stored in React state (`value` + `onChange`)",
        "It submits without JS"
      ],
      "correctIndex": 2,
      "hint": "React state is the single source of truth for controlled inputs."
    },
    {
      "id": "m7-pq-27",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: How do you read the checked state of a `<input type='checkbox' />`?",
      "options": [
        "e.target.value",
        "e.target.selected",
        "e.target.isChecked",
        "e.target.checked"
      ],
      "correctIndex": 3,
      "hint": "Checkboxes use the boolean `checked` property."
    },
    {
      "id": "m7-pq-28",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: How do you handle multiple form inputs with ONE `handleChange` function?",
      "options": [
        "Use `name` attributes and `[name]: type === 'checkbox' ? checked : value`",
        "Create 10 separate functions",
        "Use document.querySelectorAll",
        "Use eval()"
      ],
      "correctIndex": 0,
      "hint": "Computed property `[name]` dynamically updates the matching state key."
    },
    {
      "id": "m7-pq-29",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, Why must you initialize controlled text input state as `''` instead of `undefined`?",
      "options": [
        "useState forbids undefined",
        "Starting as undefined triggers the 'uncontrolled to controlled' React warning",
        "Inputs show the word 'undefined'",
        "Forms won't submit"
      ],
      "correctIndex": 1,
      "hint": "Always initialize controlled strings to `''`."
    },
    {
      "id": "m7-pq-30",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: What does `e.preventDefault()` do inside `handleSubmit(e)`?",
      "options": [
        "Clears the form fields",
        "Validates email syntax",
        "Prevents the browser's default full-page reload on form submit",
        "Sends data to server"
      ],
      "correctIndex": 2,
      "hint": "Essential for SPA React forms."
    },
    {
      "id": "m7-pq-31",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: How do you access an uploaded file from `<input type='file' onChange={...} />`?",
      "options": [
        "e.target.value",
        "e.target.file",
        "e.data.file",
        "e.target.files[0]"
      ],
      "correctIndex": 3,
      "hint": "File inputs are always uncontrolled; read `e.target.files[0]`."
    },
    {
      "id": "m7-pq-32",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: How do you create a temporary browser preview URL for an uploaded image file?",
      "options": [
        "URL.createObjectURL(file)",
        "file.toURL()",
        "JSON.stringify(file)",
        "window.preview(file)"
      ],
      "correctIndex": 0,
      "hint": "Remember to revoke it with URL.revokeObjectURL() when done."
    },
    {
      "id": "m7-pq-33",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, Why is React Hook Form popular for large production forms?",
      "options": [
        "It replaces React completely",
        "It minimizes re-renders using uncontrolled refs under the hood while giving clean validation",
        "It only works with class components",
        "It requires Redux"
      ],
      "correctIndex": 1,
      "hint": "Great performance and tiny boilerplate."
    },
    {
      "id": "m7-pq-34",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: Which hook from `react-hook-form` initializes a form?",
      "options": [
        "useHookForm()",
        "createForm()",
        "useForm()",
        "useFields()"
      ],
      "correctIndex": 2,
      "hint": "Returns register, handleSubmit, formState: { errors }, etc."
    },
    {
      "id": "m7-pq-35",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: What does `{...register('email')}` do in React Hook Form?",
      "options": [
        "Sends email to backend",
        "Creates a new useState",
        "Styles the input",
        "Connects the input's name, ref, onChange, and onBlur to React Hook Form"
      ],
      "correctIndex": 3,
      "hint": "Spreads the necessary input props automatically."
    },
    {
      "id": "m7-pq-36",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: What is Zod used for in React forms?",
      "options": [
        "Declarative schema-based data validation (with great TypeScript/JS ergonomics)",
        "Styling CSS buttons",
        "Routing between pages",
        "Fetching APIs"
      ],
      "correctIndex": 0,
      "hint": "Define rules once with `z.object({ ... })`."
    },
    {
      "id": "m7-pq-37",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, What does `z.coerce.number()` do in a Zod schema?",
      "options": [
        "Rounds decimals",
        "Converts HTML input string values like '21' into number 21 before validating",
        "Rejects all numbers",
        "Formats currency"
      ],
      "correctIndex": 1,
      "hint": "HTML inputs always emit strings, so coerce is super handy."
    },
    {
      "id": "m7-pq-38",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: How do you validate that `password` and `confirmPassword` match in Zod?",
      "options": [
        "Use z.match()",
        "Use z.equals()",
        "Use `.refine(data => data.password === data.confirmPassword, { path: ['confirmPassword'] })`",
        "Zod cannot compare two fields"
      ],
      "correctIndex": 2,
      "hint": ".refine() supports cross-field validation cleanly."
    },
    {
      "id": "m7-pq-39",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: Which resolver connects a Zod schema to React Hook Form?",
      "options": [
        "z.connect(useForm)",
        "rhfZod()",
        "schemaResolver()",
        "zodResolver(schema) from @hookform/resolvers/zod"
      ],
      "correctIndex": 3,
      "hint": "Pass `resolver: zodResolver(schema)` into `useForm()`."
    },
    {
      "id": "m7-pq-40",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: How do you control a `<select>` dropdown in React?",
      "options": [
        "Pass `value={selected}` and `onChange={e => setSelected(e.target.value)}` on `<select>`",
        "Put `selected` on `<option>` manually",
        "Use `checked` on `<select>`",
        "Select cannot be controlled"
      ],
      "correctIndex": 0,
      "hint": "React uses `value` on the `<select>` tag itself."
    },
    {
      "id": "m7-pq-41",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, How do you control a group of `<input type='radio' />` buttons?",
      "options": [
        "Use `value` only without `checked`",
        "Give them the same `name`, and set `checked={plan === 'pro'}`",
        "Wrap in `<radio-group>`",
        "Use `id` as state"
      ],
      "correctIndex": 1,
      "hint": "Compare state against each radio's value in `checked`."
    },
    {
      "id": "m7-pq-42",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: What happens if you pass `value={name}` to an input WITHOUT an `onChange` handler?",
      "options": [
        "It works normally",
        "It auto-creates state",
        "The input becomes read-only (typing does nothing) and React logs a warning",
        "It deletes the input"
      ],
      "correctIndex": 2,
      "hint": "Controlled inputs always need both value and onChange (or readOnly)."
    },
    {
      "id": "m7-pq-43",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: What does `new FormData(e.currentTarget)` allow you to do?",
      "options": [
        "Encrypt passwords",
        "Style form labels",
        "Validate Zod schemas automatically",
        "Read all named form fields easily on submit without useState for every input"
      ],
      "correctIndex": 3,
      "hint": "Great for simple uncontrolled forms."
    },
    {
      "id": "m7-pq-44",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: How do you allow selecting multiple files in `<input type='file' />`?",
      "options": [
        "Add the `multiple` attribute and use `Array.from(e.target.files)`",
        "Add `count={5}`",
        "Use `type='files'`",
        "Not supported in React"
      ],
      "correctIndex": 0,
      "hint": "`multiple` enables multi-file selection."
    },
    {
      "id": "m7-pq-45",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, How do you check an uploaded file's size is under 2 MB?",
      "options": [
        "if (file.length > 2)",
        "if (file.size > 2 * 1024 * 1024) { ... }",
        "if (file.mb > 2)",
        "if (file.weight > 2000)"
      ],
      "correctIndex": 1,
      "hint": "`file.size` is measured in bytes."
    },
    {
      "id": "m7-pq-46",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: What does `schema.safeParse(data)` return in Zod?",
      "options": [
        "Throws an uncaught error",
        "Returns true/false only",
        "`{ success: true, data }` or `{ success: false, error }` without throwing",
        "Returns a Promise"
      ],
      "correctIndex": 2,
      "hint": "safeParse avoids needing try/catch."
    },
    {
      "id": "m7-pq-47",
      "prompt": "[Quick Check — Forms & Zod Validation] Verify your understanding: In React, how does `<textarea>` differ from plain HTML?",
      "options": [
        "React has no textarea",
        "Use `innerText` prop",
        "Use `content` prop",
        "React `<textarea>` uses a `value` prop instead of children text"
      ],
      "correctIndex": 3,
      "hint": "Consistent with `<input value={...} />`."
    },
    {
      "id": "m7-pq-48",
      "prompt": "[Code Review — Forms & Zod Validation] Which statement is TRUE regarding: How do you reset a React Hook Form after successful submit?",
      "options": [
        "Call `reset()` returned by `useForm()`",
        "Reload the page",
        "Set form = null",
        "Call clearAll()"
      ],
      "correctIndex": 0,
      "hint": "useForm provides a built-in reset() helper."
    },
    {
      "id": "m7-pq-49",
      "prompt": "[Real-World Debug — Forms & Zod Validation] During a project build, Why should you validate forms on BOTH frontend and backend?",
      "options": [
        "Frontend alone is 100% secure",
        "Frontend gives instant UX feedback; backend enforces real security",
        "Backend cannot validate JSON",
        "Only for styling"
      ],
      "correctIndex": 1,
      "hint": "Never trust client-only validation for security."
    },
    {
      "id": "m7-pq-50",
      "prompt": "[Best Practice — Forms & Zod Validation] Choose the right answer: How do you manage a multi-checkbox array (e.g., skills) in state?",
      "options": [
        "Store as a single boolean",
        "Use radio buttons",
        "Add value if checked, filter it out if unchecked",
        "Mutate array with push()"
      ],
      "correctIndex": 2,
      "hint": "Toggle membership immutably with spread and filter."
    }
  ],
  "m8": [
    {
      "id": "m8-pq-1",
      "prompt": "What is `useEffect` designed for in React?",
      "options": [
        "Synchronizing a component with external systems (timers, DOM listeners, APIs)",
        "Calculating simple derived values like total price",
        "Handling button click events",
        "Replacing useState"
      ],
      "correctIndex": 0,
      "hint": "Side effects interact with things outside React rendering."
    },
    {
      "id": "m8-pq-2",
      "prompt": "When does `useEffect(() => { ... })` with NO dependency array run?",
      "options": [
        "Only once on mount",
        "Never",
        "Only on unmount",
        "After EVERY render"
      ],
      "correctIndex": 3,
      "hint": "Omitting the array runs the effect after every commit."
    },
    {
      "id": "m8-pq-3",
      "prompt": "When does `useEffect(() => { ... }, [])` with an empty array run?",
      "options": [
        "After every state change",
        "Before render",
        "Once after the initial mount (and cleanup on unmount)",
        "Every second"
      ],
      "correctIndex": 2,
      "hint": "Empty [] means no reactive dependencies."
    },
    {
      "id": "m8-pq-4",
      "prompt": "When does `useEffect(() => { ... }, [userId])` run?",
      "options": [
        "On every render",
        "On mount, and whenever `userId` changes",
        "Only on unmount",
        "Only when userId is null"
      ],
      "correctIndex": 1,
      "hint": "React compares each dependency with Object.is()."
    },
    {
      "id": "m8-pq-5",
      "prompt": "Why is returning a cleanup function from `useEffect` important?",
      "options": [
        "Prevents memory leaks by clearing timers, subscriptions, and event listeners",
        "Speeds up CSS",
        "Resets props",
        "Disables Strict Mode"
      ],
      "correctIndex": 0,
      "hint": "Cleanup runs before the next effect and on unmount."
    },
    {
      "id": "m8-pq-6",
      "prompt": "Why can't you write `useEffect(async () => { ... }, [])` directly?",
      "options": [
        "JavaScript forbids async in hooks",
        "Vite crashes on async",
        "fetch doesn't work in useEffect",
        "An async function returns a Promise, but useEffect expects either nothing or a cleanup function"
      ],
      "correctIndex": 3,
      "hint": "Define an inner `async function load()` inside the effect instead."
    },
    {
      "id": "m8-pq-7",
      "prompt": "How do you prevent API race conditions when fetching data inside `useEffect`?",
      "options": [
        "Use setTimeout(5000)",
        "Remove the dependency array",
        "Use a boolean `let ignore = false` flag and set `ignore = true` in cleanup (or AbortController)",
        "Disable buttons"
      ],
      "correctIndex": 2,
      "hint": "Ignoring stale responses ensures only the latest request updates state."
    },
    {
      "id": "m8-pq-8",
      "prompt": "What causes an infinite loop in `useEffect`?",
      "options": [
        "Using an empty [] array",
        "Updating a state variable that is in the dependency array unconditionally (or omitting the array)",
        "Returning a cleanup function",
        "Using console.log"
      ],
      "correctIndex": 1,
      "hint": "Render -> Effect -> setState -> Render -> infinite loop!"
    },
    {
      "id": "m8-pq-9",
      "prompt": "Why does React Strict Mode run `useEffect` twice on mount in development?",
      "options": [
        "To help you detect missing cleanup functions early",
        "It's a Vite bug",
        "It happens in production too",
        "To double API speed"
      ],
      "correctIndex": 0,
      "hint": "Strict Mode only double-invokes in development mode."
    },
    {
      "id": "m8-pq-10",
      "prompt": "When do you NOT need `useEffect`?",
      "options": [
        "When subscribing to window resize",
        "When running setInterval",
        "When syncing document.title",
        "When transforming data for rendering or handling user click events"
      ],
      "correctIndex": 3,
      "hint": "Compute derived state during render and handle clicks in event handlers."
    },
    {
      "id": "m8-pq-11",
      "prompt": "How do you clean up a `setInterval` created inside `useEffect`?",
      "options": [
        "clearTimeout(id);",
        "id = null;",
        "return () => clearInterval(id);",
        "window.stop();"
      ],
      "correctIndex": 2,
      "hint": "Always clear intervals in the cleanup function."
    },
    {
      "id": "m8-pq-12",
      "prompt": "How do you clean up a `window.addEventListener('resize', fn)`?",
      "options": [
        "window.resize = null;",
        "return () => window.removeEventListener('resize', fn);",
        "fn.stop();",
        "No cleanup needed"
      ],
      "correctIndex": 1,
      "hint": "Pass the exact same handler reference to removeEventListener."
    },
    {
      "id": "m8-pq-13",
      "prompt": "What are the 3 phases of a React component lifecycle?",
      "options": [
        "Mount, Update, Unmount",
        "Init, Compile, Export",
        "Load, Fetch, Save",
        "Start, Pause, Stop"
      ],
      "correctIndex": 0,
      "hint": "Components mount, re-render on updates, and unmount."
    },
    {
      "id": "m8-pq-14",
      "prompt": "What is the difference between `useEffect` and `useLayoutEffect`?",
      "options": [
        "They are identical",
        "useLayoutEffect is for API fetching",
        "useEffect blocks paint",
        "useLayoutEffect runs synchronously BEFORE browser paint (for DOM measurements); useEffect runs AFTER paint"
      ],
      "correctIndex": 3,
      "hint": "Prefer useEffect unless measuring layout to avoid visual flicker."
    },
    {
      "id": "m8-pq-15",
      "prompt": "Which ESLint rule helps catch missing `useEffect` dependencies?",
      "options": [
        "no-unused-vars",
        "react/jsx-key",
        "react-hooks/exhaustive-deps",
        "no-console"
      ],
      "correctIndex": 2,
      "hint": "Never blindly silence exhaustive-deps warnings — fix the underlying logic."
    },
    {
      "id": "m8-pq-16",
      "prompt": "If an effect depends on a state value `count` and updates it every second, how do you avoid re-creating the interval every second?",
      "options": [
        "Disable ESLint",
        "Use a functional updater `setCount(c => c + 1)` so `count` is not needed in deps",
        "Use a global variable",
        "Remove cleanup"
      ],
      "correctIndex": 1,
      "hint": "Functional updaters remove the dependency on current state."
    },
    {
      "id": "m8-pq-17",
      "prompt": "What happens to an effect's cleanup function when a dependency `[userId]` changes from 1 to 2?",
      "options": [
        "Cleanup for userId=1 runs FIRST, then the new effect for userId=2 runs",
        "Only runs on unmount",
        "Runs after userId=2 finishes",
        "Never runs"
      ],
      "correctIndex": 0,
      "hint": "React always cleans up the previous effect before running the next."
    },
    {
      "id": "m8-pq-18",
      "prompt": "Where should you trigger a POST request when a user clicks 'Submit Order'?",
      "options": [
        "Inside `useEffect(..., [])`",
        "Inside `useLayoutEffect`",
        "During render",
        "Inside the `onClick` / `onSubmit` event handler — NOT inside `useEffect`"
      ],
      "correctIndex": 3,
      "hint": "User-triggered actions belong in event handlers."
    },
    {
      "id": "m8-pq-19",
      "prompt": "Why are libraries like TanStack Query or SWR recommended over raw `useEffect` for data fetching?",
      "options": [
        "fetch() is deprecated",
        "useEffect cannot fetch JSON",
        "They handle caching, deduplication, retries, race conditions, and loading states automatically",
        "They replace React"
      ],
      "correctIndex": 2,
      "hint": "Real-world apps benefit hugely from dedicated data-fetching libraries."
    },
    {
      "id": "m8-pq-20",
      "prompt": "How do you update the browser tab title whenever `unreadCount` changes?",
      "options": [
        "document.title = unreadCount inside CSS",
        "useEffect(() => { document.title = `(${unreadCount}) Inbox`; }, [unreadCount]);",
        "window.setTitle()",
        "useState(document.title)"
      ],
      "correctIndex": 1,
      "hint": "Syncing with browser APIs like document.title is a classic useEffect use case."
    },
    {
      "id": "m8-pq-21",
      "prompt": "Can a single component have multiple `useEffect` hooks?",
      "options": [
        "Yes — separate unrelated side effects into separate useEffect hooks",
        "No, only 1 per component",
        "Max 2",
        "Only with Redux"
      ],
      "correctIndex": 0,
      "hint": "One effect per concern keeps code clean and maintainable."
    },
    {
      "id": "m8-pq-22",
      "prompt": "What is a Stale Closure inside `useEffect`?",
      "options": [
        "An unclosed curly brace",
        "A slow network call",
        "A CSS overflow",
        "An effect with `[]` reading a state variable that changed later, still seeing its initial value"
      ],
      "correctIndex": 3,
      "hint": "Include needed values in deps or use functional state updaters."
    },
    {
      "id": "m8-pq-23",
      "prompt": "Does `useEffect` run on the server during Server-Side Rendering (SSR)?",
      "options": [
        "Yes, always",
        "Only with empty []",
        "No, effects only run in the browser on the client",
        "Only in Next.js"
      ],
      "correctIndex": 2,
      "hint": "Browser APIs like `window` are safe inside useEffect."
    },
    {
      "id": "m8-pq-24",
      "prompt": "What does `AbortController` do inside a fetch `useEffect` cleanup?",
      "options": [
        "Restarts the server",
        "Cancels the in-flight HTTP request when the component unmounts or deps change",
        "Clears localStorage",
        "Deletes cookies"
      ],
      "correctIndex": 1,
      "hint": "Pass `{ signal: controller.signal }` to fetch() and call `controller.abort()` in cleanup."
    },
    {
      "id": "m8-pq-25",
      "prompt": "If you want to reset child form state when `userId` changes, what is cleaner than `useEffect`?",
      "options": [
        "Pass `key={userId}` to the child component",
        "Write 5 setState calls in useEffect",
        "Reload the page",
        "Use window.reset()"
      ],
      "correctIndex": 0,
      "hint": "Changing `key` resets state declaratively without an extra render pass."
    },
    {
      "id": "m8-pq-26",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: What is `useEffect` designed for in React?",
      "options": [
        "Calculating simple derived values like total price",
        "Handling button click events",
        "Synchronizing a component with external systems (timers, DOM listeners, APIs)",
        "Replacing useState"
      ],
      "correctIndex": 2,
      "hint": "Side effects interact with things outside React rendering."
    },
    {
      "id": "m8-pq-27",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: When does `useEffect(() => { ... })` with NO dependency array run?",
      "options": [
        "Only once on mount",
        "Never",
        "Only on unmount",
        "After EVERY render"
      ],
      "correctIndex": 3,
      "hint": "Omitting the array runs the effect after every commit."
    },
    {
      "id": "m8-pq-28",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: When does `useEffect(() => { ... }, [])` with an empty array run?",
      "options": [
        "Once after the initial mount (and cleanup on unmount)",
        "After every state change",
        "Before render",
        "Every second"
      ],
      "correctIndex": 0,
      "hint": "Empty [] means no reactive dependencies."
    },
    {
      "id": "m8-pq-29",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, When does `useEffect(() => { ... }, [userId])` run?",
      "options": [
        "On every render",
        "On mount, and whenever `userId` changes",
        "Only on unmount",
        "Only when userId is null"
      ],
      "correctIndex": 1,
      "hint": "React compares each dependency with Object.is()."
    },
    {
      "id": "m8-pq-30",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: Why is returning a cleanup function from `useEffect` important?",
      "options": [
        "Speeds up CSS",
        "Resets props",
        "Prevents memory leaks by clearing timers, subscriptions, and event listeners",
        "Disables Strict Mode"
      ],
      "correctIndex": 2,
      "hint": "Cleanup runs before the next effect and on unmount."
    },
    {
      "id": "m8-pq-31",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: Why can't you write `useEffect(async () => { ... }, [])` directly?",
      "options": [
        "JavaScript forbids async in hooks",
        "Vite crashes on async",
        "fetch doesn't work in useEffect",
        "An async function returns a Promise, but useEffect expects either nothing or a cleanup function"
      ],
      "correctIndex": 3,
      "hint": "Define an inner `async function load()` inside the effect instead."
    },
    {
      "id": "m8-pq-32",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: How do you prevent API race conditions when fetching data inside `useEffect`?",
      "options": [
        "Use a boolean `let ignore = false` flag and set `ignore = true` in cleanup (or AbortController)",
        "Use setTimeout(5000)",
        "Remove the dependency array",
        "Disable buttons"
      ],
      "correctIndex": 0,
      "hint": "Ignoring stale responses ensures only the latest request updates state."
    },
    {
      "id": "m8-pq-33",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, What causes an infinite loop in `useEffect`?",
      "options": [
        "Using an empty [] array",
        "Updating a state variable that is in the dependency array unconditionally (or omitting the array)",
        "Returning a cleanup function",
        "Using console.log"
      ],
      "correctIndex": 1,
      "hint": "Render -> Effect -> setState -> Render -> infinite loop!"
    },
    {
      "id": "m8-pq-34",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: Why does React Strict Mode run `useEffect` twice on mount in development?",
      "options": [
        "It's a Vite bug",
        "It happens in production too",
        "To help you detect missing cleanup functions early",
        "To double API speed"
      ],
      "correctIndex": 2,
      "hint": "Strict Mode only double-invokes in development mode."
    },
    {
      "id": "m8-pq-35",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: When do you NOT need `useEffect`?",
      "options": [
        "When subscribing to window resize",
        "When running setInterval",
        "When syncing document.title",
        "When transforming data for rendering or handling user click events"
      ],
      "correctIndex": 3,
      "hint": "Compute derived state during render and handle clicks in event handlers."
    },
    {
      "id": "m8-pq-36",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: How do you clean up a `setInterval` created inside `useEffect`?",
      "options": [
        "return () => clearInterval(id);",
        "clearTimeout(id);",
        "id = null;",
        "window.stop();"
      ],
      "correctIndex": 0,
      "hint": "Always clear intervals in the cleanup function."
    },
    {
      "id": "m8-pq-37",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, How do you clean up a `window.addEventListener('resize', fn)`?",
      "options": [
        "window.resize = null;",
        "return () => window.removeEventListener('resize', fn);",
        "fn.stop();",
        "No cleanup needed"
      ],
      "correctIndex": 1,
      "hint": "Pass the exact same handler reference to removeEventListener."
    },
    {
      "id": "m8-pq-38",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: What are the 3 phases of a React component lifecycle?",
      "options": [
        "Init, Compile, Export",
        "Load, Fetch, Save",
        "Mount, Update, Unmount",
        "Start, Pause, Stop"
      ],
      "correctIndex": 2,
      "hint": "Components mount, re-render on updates, and unmount."
    },
    {
      "id": "m8-pq-39",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: What is the difference between `useEffect` and `useLayoutEffect`?",
      "options": [
        "They are identical",
        "useLayoutEffect is for API fetching",
        "useEffect blocks paint",
        "useLayoutEffect runs synchronously BEFORE browser paint (for DOM measurements); useEffect runs AFTER paint"
      ],
      "correctIndex": 3,
      "hint": "Prefer useEffect unless measuring layout to avoid visual flicker."
    },
    {
      "id": "m8-pq-40",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: Which ESLint rule helps catch missing `useEffect` dependencies?",
      "options": [
        "react-hooks/exhaustive-deps",
        "no-unused-vars",
        "react/jsx-key",
        "no-console"
      ],
      "correctIndex": 0,
      "hint": "Never blindly silence exhaustive-deps warnings — fix the underlying logic."
    },
    {
      "id": "m8-pq-41",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, If an effect depends on a state value `count` and updates it every second, how do you avoid re-creating the interval every second?",
      "options": [
        "Disable ESLint",
        "Use a functional updater `setCount(c => c + 1)` so `count` is not needed in deps",
        "Use a global variable",
        "Remove cleanup"
      ],
      "correctIndex": 1,
      "hint": "Functional updaters remove the dependency on current state."
    },
    {
      "id": "m8-pq-42",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: What happens to an effect's cleanup function when a dependency `[userId]` changes from 1 to 2?",
      "options": [
        "Only runs on unmount",
        "Runs after userId=2 finishes",
        "Cleanup for userId=1 runs FIRST, then the new effect for userId=2 runs",
        "Never runs"
      ],
      "correctIndex": 2,
      "hint": "React always cleans up the previous effect before running the next."
    },
    {
      "id": "m8-pq-43",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: Where should you trigger a POST request when a user clicks 'Submit Order'?",
      "options": [
        "Inside `useEffect(..., [])`",
        "Inside `useLayoutEffect`",
        "During render",
        "Inside the `onClick` / `onSubmit` event handler — NOT inside `useEffect`"
      ],
      "correctIndex": 3,
      "hint": "User-triggered actions belong in event handlers."
    },
    {
      "id": "m8-pq-44",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: Why are libraries like TanStack Query or SWR recommended over raw `useEffect` for data fetching?",
      "options": [
        "They handle caching, deduplication, retries, race conditions, and loading states automatically",
        "fetch() is deprecated",
        "useEffect cannot fetch JSON",
        "They replace React"
      ],
      "correctIndex": 0,
      "hint": "Real-world apps benefit hugely from dedicated data-fetching libraries."
    },
    {
      "id": "m8-pq-45",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, How do you update the browser tab title whenever `unreadCount` changes?",
      "options": [
        "document.title = unreadCount inside CSS",
        "useEffect(() => { document.title = `(${unreadCount}) Inbox`; }, [unreadCount]);",
        "window.setTitle()",
        "useState(document.title)"
      ],
      "correctIndex": 1,
      "hint": "Syncing with browser APIs like document.title is a classic useEffect use case."
    },
    {
      "id": "m8-pq-46",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: Can a single component have multiple `useEffect` hooks?",
      "options": [
        "No, only 1 per component",
        "Max 2",
        "Yes — separate unrelated side effects into separate useEffect hooks",
        "Only with Redux"
      ],
      "correctIndex": 2,
      "hint": "One effect per concern keeps code clean and maintainable."
    },
    {
      "id": "m8-pq-47",
      "prompt": "[Quick Check — useEffect & Lifecycle] Verify your understanding: What is a Stale Closure inside `useEffect`?",
      "options": [
        "An unclosed curly brace",
        "A slow network call",
        "A CSS overflow",
        "An effect with `[]` reading a state variable that changed later, still seeing its initial value"
      ],
      "correctIndex": 3,
      "hint": "Include needed values in deps or use functional state updaters."
    },
    {
      "id": "m8-pq-48",
      "prompt": "[Code Review — useEffect & Lifecycle] Which statement is TRUE regarding: Does `useEffect` run on the server during Server-Side Rendering (SSR)?",
      "options": [
        "No, effects only run in the browser on the client",
        "Yes, always",
        "Only with empty []",
        "Only in Next.js"
      ],
      "correctIndex": 0,
      "hint": "Browser APIs like `window` are safe inside useEffect."
    },
    {
      "id": "m8-pq-49",
      "prompt": "[Real-World Debug — useEffect & Lifecycle] During a project build, What does `AbortController` do inside a fetch `useEffect` cleanup?",
      "options": [
        "Restarts the server",
        "Cancels the in-flight HTTP request when the component unmounts or deps change",
        "Clears localStorage",
        "Deletes cookies"
      ],
      "correctIndex": 1,
      "hint": "Pass `{ signal: controller.signal }` to fetch() and call `controller.abort()` in cleanup."
    },
    {
      "id": "m8-pq-50",
      "prompt": "[Best Practice — useEffect & Lifecycle] Choose the right answer: If you want to reset child form state when `userId` changes, what is cleaner than `useEffect`?",
      "options": [
        "Write 5 setState calls in useEffect",
        "Reload the page",
        "Pass `key={userId}` to the child component",
        "Use window.reset()"
      ],
      "correctIndex": 2,
      "hint": "Changing `key` resets state declaratively without an extra render pass."
    }
  ],
  "m9": [
    {
      "id": "m9-pq-1",
      "prompt": "What object does `useRef(initialValue)` return?",
      "options": [
        "An array `[ref, setRef]`",
        "A mutable object `{ current: initialValue }` that persists across renders",
        "A DOM string",
        "A state setter"
      ],
      "correctIndex": 1,
      "hint": "Access or update the stored value via `.current`."
    },
    {
      "id": "m9-pq-2",
      "prompt": "Does changing `ref.current` trigger a React re-render?",
      "options": [
        "No — mutating `.current` never triggers a re-render",
        "Yes, immediately",
        "Yes, after batching",
        "Only in React 19"
      ],
      "correctIndex": 0,
      "hint": "That's the core difference between useRef and useState."
    },
    {
      "id": "m9-pq-3",
      "prompt": "How do you attach a ref to an `<input>` element to focus it?",
      "options": [
        "document.focus(input)",
        "useState(input)",
        "<input id={ref} />",
        "const inputRef = useRef(null); <input ref={inputRef} /> then `inputRef.current?.focus()`"
      ],
      "correctIndex": 3,
      "hint": "React sets `inputRef.current` to the DOM node after mount."
    },
    {
      "id": "m9-pq-4",
      "prompt": "How do you smoothly scroll to a section using a ref?",
      "options": [
        "sectionRef.scroll()",
        "window.move(sectionRef)",
        "sectionRef.current?.scrollIntoView({ behavior: 'smooth' })",
        "useEffect.scroll()"
      ],
      "correctIndex": 2,
      "hint": "scrollIntoView is a built-in DOM method on elements."
    },
    {
      "id": "m9-pq-5",
      "prompt": "Why is `useRef` ideal for storing a `setInterval` timer ID?",
      "options": [
        "useState cannot store numbers",
        "It persists across re-renders without causing an unnecessary re-render when set",
        "Timers only accept refs",
        "Refs run faster"
      ],
      "correctIndex": 1,
      "hint": "Great for Stopwatch Start/Stop controls."
    },
    {
      "id": "m9-pq-6",
      "prompt": "How do you pass a `ref` to a custom child component in **React 19**?",
      "options": [
        "Pass `ref` directly as a regular prop: `function TextField({ label, ref })`",
        "Must always wrap in `forwardRef`",
        "Not possible in React 19",
        "Use `window.ref`"
      ],
      "correctIndex": 0,
      "hint": "React 19 eliminated the need for forwardRef boilerplate!"
    },
    {
      "id": "m9-pq-7",
      "prompt": "How was a `ref` passed to a custom child component in **React 18**?",
      "options": [
        "Pass `myRef` automatically",
        "Use `useState`",
        "Use `useContext`",
        "Wrap the child in `forwardRef((props, ref) => ...)`"
      ],
      "correctIndex": 3,
      "hint": "React 18 required forwardRef to receive `ref`."
    },
    {
      "id": "m9-pq-8",
      "prompt": "What is `useImperativeHandle` used for?",
      "options": [
        "Replacing useState",
        "Fetching APIs",
        "Customizing/limiting the exact methods a parent can call on a child's ref (e.g., only `focus()` and `clear()`)",
        "Styling components"
      ],
      "correctIndex": 2,
      "hint": "Protects child DOM internals by exposing a clean imperative API."
    },
    {
      "id": "m9-pq-9",
      "prompt": "When should you use `useState` instead of `useRef`?",
      "options": [
        "For storing timer IDs",
        "Whenever changing the value must update what the user sees on screen",
        "For calling `.focus()`",
        "For measuring DOM width"
      ],
      "correctIndex": 1,
      "hint": "Visible UI data -> useState; silent mutable value/DOM handle -> useRef."
    },
    {
      "id": "m9-pq-10",
      "prompt": "What is `inputRef.current` BEFORE the component finishes mounting (during initial render)?",
      "options": [
        "null (its initial value)",
        "The DOM element immediately",
        "undefined",
        "window"
      ],
      "correctIndex": 0,
      "hint": "Always access DOM refs inside event handlers or useEffect, not during render."
    },
    {
      "id": "m9-pq-11",
      "prompt": "How can you track the previous render's value of a prop or state?",
      "options": [
        "Use `useState` twice",
        "Use `history.back()`",
        "Use `localStorage`",
        "Store it in a `useRef` updated inside `useEffect` (custom `usePrevious` hook)"
      ],
      "correctIndex": 3,
      "hint": "Classic useRef pattern for comparing prev vs current values."
    },
    {
      "id": "m9-pq-12",
      "prompt": "What new feature did React 19 add to **ref callbacks** (`ref={(node) => ...}`)?",
      "options": [
        "Ref callbacks trigger re-renders",
        "Ref callbacks replace useState",
        "Ref callbacks can return a cleanup function that runs when the element unmounts",
        "Ref callbacks run on the server"
      ],
      "correctIndex": 2,
      "hint": "Just like useEffect cleanup, ref callbacks can now clean up cleanly."
    },
    {
      "id": "m9-pq-13",
      "prompt": "Should you read or write `ref.current` directly during the render body (outside handlers/effects)?",
      "options": [
        "Yes, always",
        "No — except lazy initialization, reading/writing refs during render breaks component purity",
        "Only for counters",
        "Only in Vite"
      ],
      "correctIndex": 1,
      "hint": "Keep render pure; touch refs in event handlers or effects."
    },
    {
      "id": "m9-pq-14",
      "prompt": "How do you control a `<video>` element's play/pause in React?",
      "options": [
        "Attach `videoRef` and call `videoRef.current.play()` or `.pause()`",
        "Pass `playing={true}` HTML attribute",
        "Use CSS animation",
        "Reload the video tag"
      ],
      "correctIndex": 0,
      "hint": "Imperative media APIs are a prime use case for useRef."
    },
    {
      "id": "m9-pq-15",
      "prompt": "How do you measure an element's width/height in pixels?",
      "options": [
        "`boxRef.width`",
        "`useState.width`",
        "`CSS.measure()`",
        "`boxRef.current.getBoundingClientRect()` inside `useEffect` or `useLayoutEffect`"
      ],
      "correctIndex": 3,
      "hint": "getBoundingClientRect() returns exact rendered dimensions."
    },
    {
      "id": "m9-pq-16",
      "prompt": "What happens to `myRef.current` when a component re-renders due to state change?",
      "options": [
        "It resets to null",
        "It doubles",
        "It keeps its exact stored value (unlike a normal `let` variable which resets)",
        "It deletes itself"
      ],
      "correctIndex": 2,
      "hint": "Normal local variables reset on every render; refs persist."
    },
    {
      "id": "m9-pq-17",
      "prompt": "Why shouldn't you use `useRef` to manually change text (`divRef.current.innerText = 'Hi'`)?",
      "options": [
        "innerText doesn't exist",
        "It fights React's Virtual DOM — use state and JSX instead!",
        "Refs can't access divs",
        "It is faster than JSX"
      ],
      "correctIndex": 1,
      "hint": "Let React own DOM content; use refs only for imperative escape hatches."
    },
    {
      "id": "m9-pq-18",
      "prompt": "What happens to a DOM `ref.current` when that element unmounts?",
      "options": [
        "React sets `ref.current` back to `null`",
        "It keeps the detached DOM node forever",
        "It throws an error",
        "It becomes `false`"
      ],
      "correctIndex": 0,
      "hint": "Always use optional chaining `ref.current?.focus()`."
    },
    {
      "id": "m9-pq-19",
      "prompt": "How do you store a dynamic list of DOM refs (e.g., for 20 list items)?",
      "options": [
        "Call useRef() inside a `.map()` loop",
        "Create 20 separate refs manually",
        "Not possible",
        "Use a single `useRef(new Map())` and a ref callback `ref={el => map.set(id, el)}`"
      ],
      "correctIndex": 3,
      "hint": "Never call Hooks inside loops; a Map inside one ref scales cleanly."
    },
    {
      "id": "m9-pq-20",
      "prompt": "What is the difference between a normal variable `let timerId` inside a component and `useRef(null)`?",
      "options": [
        "They behave identically",
        "`let` causes re-renders",
        "`let timerId` resets to undefined on every re-render; `useRef` preserves it across renders",
        "`useRef` resets every render"
      ],
      "correctIndex": 2,
      "hint": "Refs survive re-renders."
    },
    {
      "id": "m9-pq-21",
      "prompt": "How do you focus the first invalid field when a form fails validation?",
      "options": [
        "Call `window.focus()`",
        "Check fields in order and call `emailRef.current?.focus()` on the first invalid one",
        "Use `alert()`",
        "Set `autoFocus` on all inputs"
      ],
      "correctIndex": 1,
      "hint": "Great accessibility and UX polish!"
    },
    {
      "id": "m9-pq-22",
      "prompt": "Can `useRef` hold a function, object, or array?",
      "options": [
        "Yes — `.current` can hold any JavaScript value",
        "Only DOM nodes",
        "Only numbers",
        "Only strings"
      ],
      "correctIndex": 0,
      "hint": "useRef is a general-purpose mutable box."
    },
    {
      "id": "m9-pq-23",
      "prompt": "When using `useImperativeHandle(ref, () => ({ focus, clear }), [])`, what can the parent access?",
      "options": [
        "Everything on window",
        "Only CSS styles",
        "Nothing",
        "Only `.focus()` and `.clear()`, not the raw underlying `<input>` DOM node"
      ],
      "correctIndex": 3,
      "hint": "Encapsulates the child's internal DOM."
    },
    {
      "id": "m9-pq-24",
      "prompt": "How do you track how many times a component has rendered without causing extra renders?",
      "options": [
        "Call `setRenderCount(c => c + 1)` during render",
        "Use `useState` in `useEffect`",
        "Increment `renderCountRef.current += 1` inside `useEffect`",
        "Check `document.renders`"
      ],
      "correctIndex": 2,
      "hint": "Updating state on every render would cause an infinite loop!"
    },
    {
      "id": "m9-pq-25",
      "prompt": "What is the safest way to clear a timer stored in `timerRef.current`?",
      "options": [
        "delete timerRef;",
        "clearInterval(timerRef.current); timerRef.current = null;",
        "timerRef = null;",
        "useRef(null);"
      ],
      "correctIndex": 1,
      "hint": "Clear the interval and reset `.current` to null."
    },
    {
      "id": "m9-pq-26",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: What object does `useRef(initialValue)` return?",
      "options": [
        "An array `[ref, setRef]`",
        "A DOM string",
        "A mutable object `{ current: initialValue }` that persists across renders",
        "A state setter"
      ],
      "correctIndex": 2,
      "hint": "Access or update the stored value via `.current`."
    },
    {
      "id": "m9-pq-27",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: Does changing `ref.current` trigger a React re-render?",
      "options": [
        "Yes, immediately",
        "Yes, after batching",
        "Only in React 19",
        "No — mutating `.current` never triggers a re-render"
      ],
      "correctIndex": 3,
      "hint": "That's the core difference between useRef and useState."
    },
    {
      "id": "m9-pq-28",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: How do you attach a ref to an `<input>` element to focus it?",
      "options": [
        "const inputRef = useRef(null); <input ref={inputRef} /> then `inputRef.current?.focus()`",
        "document.focus(input)",
        "useState(input)",
        "<input id={ref} />"
      ],
      "correctIndex": 0,
      "hint": "React sets `inputRef.current` to the DOM node after mount."
    },
    {
      "id": "m9-pq-29",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, How do you smoothly scroll to a section using a ref?",
      "options": [
        "sectionRef.scroll()",
        "sectionRef.current?.scrollIntoView({ behavior: 'smooth' })",
        "window.move(sectionRef)",
        "useEffect.scroll()"
      ],
      "correctIndex": 1,
      "hint": "scrollIntoView is a built-in DOM method on elements."
    },
    {
      "id": "m9-pq-30",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: Why is `useRef` ideal for storing a `setInterval` timer ID?",
      "options": [
        "useState cannot store numbers",
        "Timers only accept refs",
        "It persists across re-renders without causing an unnecessary re-render when set",
        "Refs run faster"
      ],
      "correctIndex": 2,
      "hint": "Great for Stopwatch Start/Stop controls."
    },
    {
      "id": "m9-pq-31",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: How do you pass a `ref` to a custom child component in **React 19**?",
      "options": [
        "Must always wrap in `forwardRef`",
        "Not possible in React 19",
        "Use `window.ref`",
        "Pass `ref` directly as a regular prop: `function TextField({ label, ref })`"
      ],
      "correctIndex": 3,
      "hint": "React 19 eliminated the need for forwardRef boilerplate!"
    },
    {
      "id": "m9-pq-32",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: How was a `ref` passed to a custom child component in **React 18**?",
      "options": [
        "Wrap the child in `forwardRef((props, ref) => ...)`",
        "Pass `myRef` automatically",
        "Use `useState`",
        "Use `useContext`"
      ],
      "correctIndex": 0,
      "hint": "React 18 required forwardRef to receive `ref`."
    },
    {
      "id": "m9-pq-33",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, What is `useImperativeHandle` used for?",
      "options": [
        "Replacing useState",
        "Customizing/limiting the exact methods a parent can call on a child's ref (e.g., only `focus()` and `clear()`)",
        "Fetching APIs",
        "Styling components"
      ],
      "correctIndex": 1,
      "hint": "Protects child DOM internals by exposing a clean imperative API."
    },
    {
      "id": "m9-pq-34",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: When should you use `useState` instead of `useRef`?",
      "options": [
        "For storing timer IDs",
        "For calling `.focus()`",
        "Whenever changing the value must update what the user sees on screen",
        "For measuring DOM width"
      ],
      "correctIndex": 2,
      "hint": "Visible UI data -> useState; silent mutable value/DOM handle -> useRef."
    },
    {
      "id": "m9-pq-35",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: What is `inputRef.current` BEFORE the component finishes mounting (during initial render)?",
      "options": [
        "The DOM element immediately",
        "undefined",
        "window",
        "null (its initial value)"
      ],
      "correctIndex": 3,
      "hint": "Always access DOM refs inside event handlers or useEffect, not during render."
    },
    {
      "id": "m9-pq-36",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: How can you track the previous render's value of a prop or state?",
      "options": [
        "Store it in a `useRef` updated inside `useEffect` (custom `usePrevious` hook)",
        "Use `useState` twice",
        "Use `history.back()`",
        "Use `localStorage`"
      ],
      "correctIndex": 0,
      "hint": "Classic useRef pattern for comparing prev vs current values."
    },
    {
      "id": "m9-pq-37",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, What new feature did React 19 add to **ref callbacks** (`ref={(node) => ...}`)?",
      "options": [
        "Ref callbacks trigger re-renders",
        "Ref callbacks can return a cleanup function that runs when the element unmounts",
        "Ref callbacks replace useState",
        "Ref callbacks run on the server"
      ],
      "correctIndex": 1,
      "hint": "Just like useEffect cleanup, ref callbacks can now clean up cleanly."
    },
    {
      "id": "m9-pq-38",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: Should you read or write `ref.current` directly during the render body (outside handlers/effects)?",
      "options": [
        "Yes, always",
        "Only for counters",
        "No — except lazy initialization, reading/writing refs during render breaks component purity",
        "Only in Vite"
      ],
      "correctIndex": 2,
      "hint": "Keep render pure; touch refs in event handlers or effects."
    },
    {
      "id": "m9-pq-39",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: How do you control a `<video>` element's play/pause in React?",
      "options": [
        "Pass `playing={true}` HTML attribute",
        "Use CSS animation",
        "Reload the video tag",
        "Attach `videoRef` and call `videoRef.current.play()` or `.pause()`"
      ],
      "correctIndex": 3,
      "hint": "Imperative media APIs are a prime use case for useRef."
    },
    {
      "id": "m9-pq-40",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: How do you measure an element's width/height in pixels?",
      "options": [
        "`boxRef.current.getBoundingClientRect()` inside `useEffect` or `useLayoutEffect`",
        "`boxRef.width`",
        "`useState.width`",
        "`CSS.measure()`"
      ],
      "correctIndex": 0,
      "hint": "getBoundingClientRect() returns exact rendered dimensions."
    },
    {
      "id": "m9-pq-41",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, What happens to `myRef.current` when a component re-renders due to state change?",
      "options": [
        "It resets to null",
        "It keeps its exact stored value (unlike a normal `let` variable which resets)",
        "It doubles",
        "It deletes itself"
      ],
      "correctIndex": 1,
      "hint": "Normal local variables reset on every render; refs persist."
    },
    {
      "id": "m9-pq-42",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: Why shouldn't you use `useRef` to manually change text (`divRef.current.innerText = 'Hi'`)?",
      "options": [
        "innerText doesn't exist",
        "Refs can't access divs",
        "It fights React's Virtual DOM — use state and JSX instead!",
        "It is faster than JSX"
      ],
      "correctIndex": 2,
      "hint": "Let React own DOM content; use refs only for imperative escape hatches."
    },
    {
      "id": "m9-pq-43",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: What happens to a DOM `ref.current` when that element unmounts?",
      "options": [
        "It keeps the detached DOM node forever",
        "It throws an error",
        "It becomes `false`",
        "React sets `ref.current` back to `null`"
      ],
      "correctIndex": 3,
      "hint": "Always use optional chaining `ref.current?.focus()`."
    },
    {
      "id": "m9-pq-44",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: How do you store a dynamic list of DOM refs (e.g., for 20 list items)?",
      "options": [
        "Use a single `useRef(new Map())` and a ref callback `ref={el => map.set(id, el)}`",
        "Call useRef() inside a `.map()` loop",
        "Create 20 separate refs manually",
        "Not possible"
      ],
      "correctIndex": 0,
      "hint": "Never call Hooks inside loops; a Map inside one ref scales cleanly."
    },
    {
      "id": "m9-pq-45",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, What is the difference between a normal variable `let timerId` inside a component and `useRef(null)`?",
      "options": [
        "They behave identically",
        "`let timerId` resets to undefined on every re-render; `useRef` preserves it across renders",
        "`let` causes re-renders",
        "`useRef` resets every render"
      ],
      "correctIndex": 1,
      "hint": "Refs survive re-renders."
    },
    {
      "id": "m9-pq-46",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: How do you focus the first invalid field when a form fails validation?",
      "options": [
        "Call `window.focus()`",
        "Use `alert()`",
        "Check fields in order and call `emailRef.current?.focus()` on the first invalid one",
        "Set `autoFocus` on all inputs"
      ],
      "correctIndex": 2,
      "hint": "Great accessibility and UX polish!"
    },
    {
      "id": "m9-pq-47",
      "prompt": "[Quick Check — useRef & DOM Access] Verify your understanding: Can `useRef` hold a function, object, or array?",
      "options": [
        "Only DOM nodes",
        "Only numbers",
        "Only strings",
        "Yes — `.current` can hold any JavaScript value"
      ],
      "correctIndex": 3,
      "hint": "useRef is a general-purpose mutable box."
    },
    {
      "id": "m9-pq-48",
      "prompt": "[Code Review — useRef & DOM Access] Which statement is TRUE regarding: When using `useImperativeHandle(ref, () => ({ focus, clear }), [])`, what can the parent access?",
      "options": [
        "Only `.focus()` and `.clear()`, not the raw underlying `<input>` DOM node",
        "Everything on window",
        "Only CSS styles",
        "Nothing"
      ],
      "correctIndex": 0,
      "hint": "Encapsulates the child's internal DOM."
    },
    {
      "id": "m9-pq-49",
      "prompt": "[Real-World Debug — useRef & DOM Access] During a project build, How do you track how many times a component has rendered without causing extra renders?",
      "options": [
        "Call `setRenderCount(c => c + 1)` during render",
        "Increment `renderCountRef.current += 1` inside `useEffect`",
        "Use `useState` in `useEffect`",
        "Check `document.renders`"
      ],
      "correctIndex": 1,
      "hint": "Updating state on every render would cause an infinite loop!"
    },
    {
      "id": "m9-pq-50",
      "prompt": "[Best Practice — useRef & DOM Access] Choose the right answer: What is the safest way to clear a timer stored in `timerRef.current`?",
      "options": [
        "delete timerRef;",
        "timerRef = null;",
        "clearInterval(timerRef.current); timerRef.current = null;",
        "useRef(null);"
      ],
      "correctIndex": 2,
      "hint": "Clear the interval and reset `.current` to null."
    }
  ]
};
