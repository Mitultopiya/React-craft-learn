// Company-Asked React Interview Questions: 18 Top Overall + 25 per Module (250 Total)
export const ALL_TOP_18_INTERVIEW = [
  {
    "id": "top18-1",
    "moduleId": "m0",
    "moduleNumber": 0,
    "moduleLabel": "Module 0: Getting Started & ES6+",
    "companies": [
      "Infosys",
      "Razorpay"
    ],
    "importance": "High",
    "q": "What command checks if Node.js is installed on your system?",
    "a": "node -v. Key Interview Tip: Use the node CLI with the version flag."
  },
  {
    "id": "top18-2",
    "moduleId": "m1",
    "moduleNumber": 1,
    "moduleLabel": "Module 1: JSX Fundamentals",
    "companies": [
      "Amazon",
      "Atlassian"
    ],
    "importance": "High",
    "q": "What does JSX stand for?",
    "a": "JavaScript XML. Key Interview Tip: JSX lets you write XML/HTML-like syntax inside JavaScript."
  },
  {
    "id": "top18-3",
    "moduleId": "m2",
    "moduleNumber": 2,
    "moduleLabel": "Module 2: Components & Props",
    "companies": [
      "Microsoft",
      "Wipro"
    ],
    "importance": "High",
    "q": "How must every custom React component name start?",
    "a": "With an Uppercase letter (PascalCase). Key Interview Tip: React treats lowercase tags as built-in HTML elements."
  },
  {
    "id": "top18-4",
    "moduleId": "m3",
    "moduleNumber": 3,
    "moduleLabel": "Module 3: State & useState",
    "companies": [
      "Paytm",
      "Swiggy"
    ],
    "importance": "High",
    "q": "What does `useState(0)` return?",
    "a": "An array of [currentValue, setterFunction]. Key Interview Tip: Use array destructuring: const [count, setCount] = useState(0)."
  },
  {
    "id": "top18-5",
    "moduleId": "m4",
    "moduleNumber": 4,
    "moduleLabel": "Module 4: Event Handling",
    "companies": [
      "Infosys",
      "Razorpay"
    ],
    "importance": "High",
    "q": "How are event names written in React JSX?",
    "a": "camelCase (onClick, onChange, onSubmit). Key Interview Tip: React events use camelCase."
  },
  {
    "id": "top18-6",
    "moduleId": "m5",
    "moduleNumber": 5,
    "moduleLabel": "Module 5: Conditional Rendering",
    "companies": [
      "Amazon",
      "Atlassian"
    ],
    "importance": "High",
    "q": "What is Conditional Rendering in React?",
    "a": "Showing different UI elements based on state or props conditions. Key Interview Tip: Just like JS conditions, React renders UI matching current state."
  },
  {
    "id": "top18-7",
    "moduleId": "m6",
    "moduleNumber": 6,
    "moduleLabel": "Module 6: Lists & Keys",
    "companies": [
      "Microsoft",
      "Wipro"
    ],
    "importance": "High",
    "q": "Which array method is standard for rendering a list of items in React?",
    "a": "map(). Key Interview Tip: map() returns a new array of JSX elements."
  },
  {
    "id": "top18-8",
    "moduleId": "m7",
    "moduleNumber": 7,
    "moduleLabel": "Module 7: Forms & Zod Validation",
    "companies": [
      "Paytm",
      "Swiggy"
    ],
    "importance": "High",
    "q": "What defines a Controlled Component in React forms?",
    "a": "Its value is stored in React state (`value` + `onChange`). Key Interview Tip: React state is the single source of truth for controlled inputs."
  },
  {
    "id": "top18-9",
    "moduleId": "m8",
    "moduleNumber": 8,
    "moduleLabel": "Module 8: useEffect & Lifecycle",
    "companies": [
      "Infosys",
      "Razorpay"
    ],
    "importance": "High",
    "q": "What is `useEffect` designed for in React?",
    "a": "Synchronizing a component with external systems (timers, DOM listeners, APIs). Key Interview Tip: Side effects interact with things outside React rendering."
  },
  {
    "id": "top18-10",
    "moduleId": "m9",
    "moduleNumber": 9,
    "moduleLabel": "Module 9: useRef & DOM Access",
    "companies": [
      "Amazon",
      "Atlassian"
    ],
    "importance": "High",
    "q": "What object does `useRef(initialValue)` return?",
    "a": "A mutable object `{ current: initialValue }` that persists across renders. Key Interview Tip: Access or update the stored value via `.current`."
  },
  {
    "id": "top18-11",
    "moduleId": "m0",
    "moduleNumber": 0,
    "moduleLabel": "Module 0: Getting Started & ES6+",
    "companies": [
      "Swiggy",
      "Zomato"
    ],
    "importance": "High",
    "q": "Which command creates a new React project using Vite?",
    "a": "npm create vite@latest. Key Interview Tip: Modern React docs recommend Vite's create command."
  },
  {
    "id": "top18-12",
    "moduleId": "m1",
    "moduleNumber": 1,
    "moduleLabel": "Module 1: JSX Fundamentals",
    "companies": [
      "Razorpay",
      "Meta"
    ],
    "importance": "High",
    "q": "Which attribute replaces HTML's `class` in JSX?",
    "a": "className. Key Interview Tip: class is a reserved keyword in JavaScript."
  },
  {
    "id": "top18-13",
    "moduleId": "m2",
    "moduleNumber": 2,
    "moduleLabel": "Module 2: Components & Props",
    "companies": [
      "Atlassian",
      "TCS"
    ],
    "importance": "High",
    "q": "What are `props` in React?",
    "a": "Read-only inputs passed from parent to child component. Key Interview Tip: Props are like function parameters passed down the tree."
  },
  {
    "id": "top18-14",
    "moduleId": "m3",
    "moduleNumber": 3,
    "moduleLabel": "Module 3: State & useState",
    "companies": [
      "Wipro",
      "Flipkart"
    ],
    "importance": "High",
    "q": "Why use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
    "a": "It always reads the latest queued state even across batched updates. Key Interview Tip: Functional updates prevent stale state bugs."
  },
  {
    "id": "top18-15",
    "moduleId": "m4",
    "moduleNumber": 4,
    "moduleLabel": "Module 4: Event Handling",
    "companies": [
      "Swiggy",
      "Zomato"
    ],
    "importance": "High",
    "q": "What is a SyntheticEvent in React?",
    "a": "A cross-browser wrapper around the browser's native event. Key Interview Tip: It provides a consistent event API across all browsers."
  },
  {
    "id": "top18-16",
    "moduleId": "m5",
    "moduleNumber": 5,
    "moduleLabel": "Module 5: Conditional Rendering",
    "companies": [
      "Razorpay",
      "Meta"
    ],
    "importance": "High",
    "q": "What does `<div>{0 && <Badge />}</div>` render on screen?",
    "a": "0. Key Interview Tip: React renders the number 0! Always write `count > 0 && <Badge />`."
  },
  {
    "id": "top18-17",
    "moduleId": "m6",
    "moduleNumber": 6,
    "moduleLabel": "Module 6: Lists & Keys",
    "companies": [
      "Atlassian",
      "TCS"
    ],
    "importance": "High",
    "q": "Why does React require a unique `key` prop on list items?",
    "a": "So React can identify which items changed, were added, or removed cleanly. Key Interview Tip: Keys act as permanent name-tags during reconciliation."
  },
  {
    "id": "top18-18",
    "moduleId": "m7",
    "moduleNumber": 7,
    "moduleLabel": "Module 7: Forms & Zod Validation",
    "companies": [
      "Wipro",
      "Flipkart"
    ],
    "importance": "High",
    "q": "How do you read the checked state of a `<input type='checkbox' />`?",
    "a": "e.target.checked. Key Interview Tip: Checkboxes use the boolean `checked` property."
  }
];

export const INTERVIEW_BY_MODULE = {
  "m0": [
    {
      "id": "m0-iq-1",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What command checks if Node.js is installed on your system?",
      "a": "node -v. Key Interview Tip: Use the node CLI with the version flag."
    },
    {
      "id": "m0-iq-2",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "Which command creates a new React project using Vite?",
      "a": "npm create vite@latest. Key Interview Tip: Modern React docs recommend Vite's create command."
    },
    {
      "id": "m0-iq-3",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "What is the Virtual DOM in React?",
      "a": "A lightweight JS copy of the real DOM. Key Interview Tip: React diffs a lightweight JS tree before touching the real DOM."
    },
    {
      "id": "m0-iq-4",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "React is primarily classified as a:",
      "a": "JavaScript UI Library. Key Interview Tip: React focuses specifically on building user interfaces."
    },
    {
      "id": "m0-iq-5",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "In an SPA (Single Page Application), how does navigation work?",
      "a": "Components swap inside one HTML page without full reload. Key Interview Tip: SPA updates the DOM dynamically inside index.html."
    },
    {
      "id": "m0-iq-6",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "Which file is the main HTML shell in a Vite React project?",
      "a": "index.html. Key Interview Tip: Vite serves index.html from the project root."
    },
    {
      "id": "m0-iq-7",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "Which file mounts the React root into the DOM in Vite?",
      "a": "src/main.jsx. Key Interview Tip: main.jsx calls createRoot(document.getElementById('root'))."
    },
    {
      "id": "m0-iq-8",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What does `npm run dev` do in a Vite React project?",
      "a": "Starts the local development server with HMR. Key Interview Tip: dev runs the Vite development server."
    },
    {
      "id": "m0-iq-9",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "What does `const city = user?.address?.city ?? 'Ahmedabad'` do if `user` is null?",
      "a": "Returns 'Ahmedabad' safely without crashing. Key Interview Tip: Optional chaining (?.) avoids crashes and ?? provides the fallback."
    },
    {
      "id": "m0-iq-10",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What does `0 ?? 10` evaluate to in JavaScript?",
      "a": "0. Key Interview Tip: Nullish coalescing (??) only falls back on null or undefined."
    },
    {
      "id": "m0-iq-11",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "What does `0 || 10` evaluate to in JavaScript?",
      "a": "10. Key Interview Tip: Logical OR (||) treats 0 as falsy and returns the right side."
    },
    {
      "id": "m0-iq-12",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "Which array method transforms every item and returns a new array of the same length?",
      "a": "map(). Key Interview Tip: map() creates a new transformed array."
    },
    {
      "id": "m0-iq-13",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Which array method keeps only elements that pass a condition?",
      "a": "filter(). Key Interview Tip: filter() returns a new array of matching items."
    },
    {
      "id": "m0-iq-14",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "Which array method combines all array items into a single value (like a sum)?",
      "a": "reduce(). Key Interview Tip: reduce() accumulates values into a single output."
    },
    {
      "id": "m0-iq-15",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "What does the spread operator `[...arr1, ...arr2]` do?",
      "a": "Merges elements into a new array without mutating originals. Key Interview Tip: Spread (...) creates a shallow copy."
    },
    {
      "id": "m0-iq-16",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "How do you destructure `name` and `age` from `const user = { name: 'Riya', age: 21 }`?",
      "a": "const { name, age } = user;. Key Interview Tip: Object destructuring uses curly braces {}."
    },
    {
      "id": "m0-iq-17",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "How do you import a default export `Header` from `./Header.jsx`?",
      "a": "import Header from './Header.jsx'. Key Interview Tip: Default exports are imported without curly braces."
    },
    {
      "id": "m0-iq-18",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "How do you import a named export `add` from `./math.js`?",
      "a": "import { add } from './math.js'. Key Interview Tip: Named exports must be wrapped in curly braces {}."
    },
    {
      "id": "m0-iq-19",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Which keyword pauses inside an `async` function until a Promise resolves?",
      "a": "await. Key Interview Tip: await can only be used inside an async function (or top-level module)."
    },
    {
      "id": "m0-iq-20",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "How should errors be caught when using `async/await` with `fetch()`?",
      "a": "try { ... } catch (err) { ... }. Key Interview Tip: Wrap awaited calls in a try...catch block."
    },
    {
      "id": "m0-iq-21",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "What does `fetch(url)` return?",
      "a": "A Promise that resolves to a Response object. Key Interview Tip: Call await res.json() on the resolved Response."
    },
    {
      "id": "m0-iq-22",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "Why is Declarative UI easier to maintain than Imperative DOM manipulation?",
      "a": "You describe WHAT the UI should look like for a given state. Key Interview Tip: React handles DOM updates automatically from state."
    },
    {
      "id": "m0-iq-23",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "What is `package.json` used for?",
      "a": "Tracking project dependencies, scripts, and metadata. Key Interview Tip: npm reads package.json to install packages and run scripts."
    },
    {
      "id": "m0-iq-24",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "What is the Rest parameter syntax in a function `function sum(...nums)`?",
      "a": "Collects remaining arguments into an array. Key Interview Tip: Rest (...) gathers multiple arguments into one array."
    },
    {
      "id": "m0-iq-25",
      "moduleId": "m0",
      "moduleNumber": 0,
      "moduleLabel": "Module 0: Getting Started & ES6+",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Which arrow function implicitly returns `a + b`?",
      "a": "const add = (a, b) => a + b;. Key Interview Tip: Omitting curly braces {} gives an implicit return."
    }
  ],
  "m1": [
    {
      "id": "m1-iq-1",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "What does JSX stand for?",
      "a": "JavaScript XML. Key Interview Tip: JSX lets you write XML/HTML-like syntax inside JavaScript."
    },
    {
      "id": "m1-iq-2",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "Which attribute replaces HTML's `class` in JSX?",
      "a": "className. Key Interview Tip: class is a reserved keyword in JavaScript."
    },
    {
      "id": "m1-iq-3",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "Which attribute replaces HTML's `for` on a `<label>` in JSX?",
      "a": "htmlFor. Key Interview Tip: for is a reserved loop keyword in JavaScript."
    },
    {
      "id": "m1-iq-4",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "How do you embed a JavaScript expression inside JSX?",
      "a": "Inside single curly braces { }. Key Interview Tip: Curly braces {} switch JSX into JavaScript expression mode."
    },
    {
      "id": "m1-iq-5",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What is the correct syntax for inline styles in JSX?",
      "a": "style={{ color: 'teal', fontSize: '16px' }}. Key Interview Tip: Pass a JavaScript object with camelCase CSS property names."
    },
    {
      "id": "m1-iq-6",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "What is a React Fragment shorthand?",
      "a": "<> ... </>. Key Interview Tip: Empty angle brackets group siblings without adding DOM nodes."
    },
    {
      "id": "m1-iq-7",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "Why must a React component return a single root element?",
      "a": "JSX compiles to one React.createElement() return value. Key Interview Tip: A JavaScript function can only return one value."
    },
    {
      "id": "m1-iq-8",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "How must void tags like `<img>` and `<input>` be written in JSX?",
      "a": "Self-closed: <img /> and <input />. Key Interview Tip: JSX requires every tag to be explicitly closed."
    },
    {
      "id": "m1-iq-9",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "How do you write a comment inside JSX markup?",
      "a": "{/* comment */}. Key Interview Tip: Wrap a JS block comment inside curly braces {}."
    },
    {
      "id": "m1-iq-10",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What does Babel compile JSX into behind the scenes?",
      "a": "React.createElement() / jsx() function calls. Key Interview Tip: JSX is syntactic sugar for React element creation calls."
    },
    {
      "id": "m1-iq-11",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "Which event attribute casing is valid in JSX?",
      "a": "onClick. Key Interview Tip: JSX uses camelCase for event handlers and attributes."
    },
    {
      "id": "m1-iq-12",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "Which attribute replaces HTML's `tabindex` in JSX?",
      "a": "tabIndex. Key Interview Tip: Multi-word HTML attributes become camelCase in JSX."
    },
    {
      "id": "m1-iq-13",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "Which attribute replaces HTML's `readonly` in JSX?",
      "a": "readOnly. Key Interview Tip: CamelCase: readOnly."
    },
    {
      "id": "m1-iq-14",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "Can you place an `if (...)` statement directly inside JSX `{ }`?",
      "a": "No, only expressions like ternary (? :) or && are allowed. Key Interview Tip: Curly braces in JSX accept expressions, not statements."
    },
    {
      "id": "m1-iq-15",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "What happens if you try to render a plain JS object `{ { a: 1 } }` directly in JSX?",
      "a": "React throws an error: Objects are not valid as a React child. Key Interview Tip: Render specific properties like `{obj.a}` instead."
    },
    {
      "id": "m1-iq-16",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "How do you dynamically set an image `src` from a variable `imgUrl`?",
      "a": "<img src={imgUrl} alt='demo' />. Key Interview Tip: Use curly braces without quotes around the variable."
    },
    {
      "id": "m1-iq-17",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "What does `{true}` or `{false}` render inside JSX?",
      "a": "Nothing (booleans are ignored). Key Interview Tip: React ignores boolean, null, and undefined children."
    },
    {
      "id": "m1-iq-18",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Which is valid JSX for rendering an array `['A', 'B']`?",
      "a": "{items.map(x => <span key={x}>{x}</span>)}. Key Interview Tip: Use map() because it returns a new array of JSX elements."
    },
    {
      "id": "m1-iq-19",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "When do you need `<React.Fragment key={id}>` instead of `<>`?",
      "a": "When you need to attach a `key` prop inside a list. Key Interview Tip: The shorthand <> cannot accept attributes like key."
    },
    {
      "id": "m1-iq-20",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "How do you conditionally apply a CSS class in JSX?",
      "a": "className={isActive ? 'btn active' : 'btn'}. Key Interview Tip: Use a ternary or template literal inside className={...}."
    },
    {
      "id": "m1-iq-21",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "What does `2 + 3` inside `<p>{2 + 3}</p>` render?",
      "a": "5. Key Interview Tip: Expressions inside {} are evaluated before rendering."
    },
    {
      "id": "m1-iq-22",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Which is a common JSX mistake?",
      "a": "Writing `onclick` lowercase instead of `onClick`. Key Interview Tip: Lowercase onclick is ignored or warns in React."
    },
    {
      "id": "m1-iq-23",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "Can you store JSX inside a normal JavaScript variable?",
      "a": "Yes: const heading = <h1>Hi</h1>;. Key Interview Tip: JSX evaluates to a regular JS object."
    },
    {
      "id": "m1-iq-24",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "What does `style={{ backgroundColor: '#0D6E5C' }}` set?",
      "a": "Inline CSS background-color. Key Interview Tip: Hyphenated CSS properties become camelCase in JS style objects."
    },
    {
      "id": "m1-iq-25",
      "moduleId": "m1",
      "moduleNumber": 1,
      "moduleLabel": "Module 1: JSX Fundamentals",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "Why is JSX safer against XSS attacks by default?",
      "a": "React escapes embedded values before rendering to the DOM. Key Interview Tip: Embedded strings are escaped automatically."
    }
  ],
  "m2": [
    {
      "id": "m2-iq-1",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "How must every custom React component name start?",
      "a": "With an Uppercase letter (PascalCase). Key Interview Tip: React treats lowercase tags as built-in HTML elements."
    },
    {
      "id": "m2-iq-2",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What are `props` in React?",
      "a": "Read-only inputs passed from parent to child component. Key Interview Tip: Props are like function parameters passed down the tree."
    },
    {
      "id": "m2-iq-3",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "Can a child component directly modify `props.title = 'New'`?",
      "a": "No, props are strictly read-only (immutable). Key Interview Tip: Never mutate props directly."
    },
    {
      "id": "m2-iq-4",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What is the special prop used to pass nested JSX between opening and closing tags?",
      "a": "children. Key Interview Tip: Everything between <Card>...</Card> arrives as props.children."
    },
    {
      "id": "m2-iq-5",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "How do you set a default prop value in a modern functional component?",
      "a": "function Card({ role = 'Student' }). Key Interview Tip: Use standard ES6 default parameter syntax while destructuring."
    },
    {
      "id": "m2-iq-6",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "What is One-Way Data Flow in React?",
      "a": "Data flows top-down from parent to child via props. Key Interview Tip: Parent passes data down; child notifies parent via callback props."
    },
    {
      "id": "m2-iq-7",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "How can a child component send data back up to its parent?",
      "a": "By calling a callback function passed down as a prop. Key Interview Tip: Example: parent passes onSelect={handleSelect}."
    },
    {
      "id": "m2-iq-8",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "What is Prop Drilling?",
      "a": "Passing props through many intermediate components that don't use them. Key Interview Tip: Prop drilling happens in deeply nested component trees."
    },
    {
      "id": "m2-iq-9",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "Which data types can be passed as props in React?",
      "a": "Strings, numbers, booleans, arrays, objects, functions, and JSX. Key Interview Tip: Any valid JavaScript value can be passed as a prop."
    },
    {
      "id": "m2-iq-10",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "How do you pass a boolean prop `isVerified` as `true` in shorthand?",
      "a": "<Badge isVerified />. Key Interview Tip: Omitting the value defaults a prop to true."
    },
    {
      "id": "m2-iq-11",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "What is Component Composition?",
      "a": "Combining small focused components to build complex UIs. Key Interview Tip: React favors composition over inheritance."
    },
    {
      "id": "m2-iq-12",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "How do you pass a number `25` as a prop (not the string '25')?",
      "a": "<User age={25} />. Key Interview Tip: Use curly braces {} for non-string values."
    },
    {
      "id": "m2-iq-13",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "What does `<UserCard {...user} />` do?",
      "a": "Spreads all properties of the `user` object as individual props. Key Interview Tip: JSX prop spreading passes each key as a prop."
    },
    {
      "id": "m2-iq-14",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "What is the main difference between a Component and a Prop?",
      "a": "A component is the reusable UI function; props are the data passed into it. Key Interview Tip: Think function (Component) vs arguments (Props)."
    },
    {
      "id": "m2-iq-15",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Which syntax cleanly destructures `name` and `price` props?",
      "a": "function Product({ name, price }) { ... }. Key Interview Tip: Destructure the first parameter object with {}."
    },
    {
      "id": "m2-iq-16",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "What is `PropTypes.string.isRequired` used for?",
      "a": "Runtime warning if a required string prop is missing or wrong type. Key Interview Tip: PropTypes provides runtime prop validation."
    },
    {
      "id": "m2-iq-17",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "Why are Functional Components preferred over Class Components in modern React?",
      "a": "Simpler syntax, Hooks support, and less boilerplate. Key Interview Tip: Hooks made functional components the modern React standard."
    },
    {
      "id": "m2-iq-18",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "What happens if you pass `<Button onClick={handleSave()} />` with parentheses?",
      "a": "handleSave runs immediately during render instead of on click. Key Interview Tip: Pass the function reference `onClick={handleSave}` or `() => handleSave()`."
    },
    {
      "id": "m2-iq-19",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Can a component render itself or nest other components inside its JSX?",
      "a": "Yes, components can freely nest other components. Key Interview Tip: Component trees can nest as deeply as needed."
    },
    {
      "id": "m2-iq-20",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "Which prop name is conventional for a click callback passed to a custom button?",
      "a": "onClick or onSelect. Key Interview Tip: React convention prefixes callback props with `on`."
    },
    {
      "id": "m2-iq-21",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "If `<Card />` receives no children, what is `props.children`?",
      "a": "undefined. Key Interview Tip: Missing props evaluate to undefined."
    },
    {
      "id": "m2-iq-22",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "How do you pass a JSX icon as a prop?",
      "a": "<Button icon={<StarIcon />} />. Key Interview Tip: JSX is a valid JS expression inside {}."
    },
    {
      "id": "m2-iq-23",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "What is a 'pure' React component?",
      "a": "Given the same props, it always returns the same JSX without side effects. Key Interview Tip: Purity keeps rendering predictable."
    },
    {
      "id": "m2-iq-24",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "How do you pass multiple elements via `children`?",
      "a": "Place all elements between <Wrapper>...</Wrapper>. Key Interview Tip: React passes all nested elements as props.children."
    },
    {
      "id": "m2-iq-25",
      "moduleId": "m2",
      "moduleNumber": 2,
      "moduleLabel": "Module 2: Components & Props",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Why shouldn't you define a child component inside another component's render body?",
      "a": "It gets recreated on every render, resetting its state and DOM. Key Interview Tip: Always define components at the top level of a module."
    }
  ],
  "m3": [
    {
      "id": "m3-iq-1",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What does `useState(0)` return?",
      "a": "An array of [currentValue, setterFunction]. Key Interview Tip: Use array destructuring: const [count, setCount] = useState(0)."
    },
    {
      "id": "m3-iq-2",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "Why use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
      "a": "It always reads the latest queued state even across batched updates. Key Interview Tip: Functional updates prevent stale state bugs."
    },
    {
      "id": "m3-iq-3",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "What is Automatic Batching in React 18+?",
      "a": "Grouping multiple state updates into a single re-render for performance. Key Interview Tip: React batches multiple setters called together."
    },
    {
      "id": "m3-iq-4",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What happens if you mutate state directly (`items.push('x'); setItems(items)`)?",
      "a": "React sees the same array reference and skips re-rendering. Key Interview Tip: Always create a new array/object reference: `[...items, 'x']`."
    },
    {
      "id": "m3-iq-5",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "What is Lazy Initial State in `useState(() => compute())`?",
      "a": "The initializer function runs only once on the initial render. Key Interview Tip: Pass a function reference without calling it: `useState(initFn)`."
    },
    {
      "id": "m3-iq-6",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "How do you immutably update `city` inside `user` state object?",
      "a": "setUser(prev => ({ ...prev, city: 'Surat' })). Key Interview Tip: Spread previous properties so you don't lose `name` or other keys."
    },
    {
      "id": "m3-iq-7",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "How do you remove an item with `id === 3` from an array state?",
      "a": "setItems(prev => prev.filter(item => item.id !== 3)). Key Interview Tip: filter() returns a brand new array without the removed item."
    },
    {
      "id": "m3-iq-8",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "How do you update one object inside an array state by `id`?",
      "a": "setItems(prev => prev.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x)). Key Interview Tip: map() creates a new array and replaces only the matching item."
    },
    {
      "id": "m3-iq-9",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "What is Derived State?",
      "a": "A value calculated directly during render from existing state/props. Key Interview Tip: Example: `const total = cart.reduce(...)` — no extra useState needed!"
    },
    {
      "id": "m3-iq-10",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "When should you Lift State Up?",
      "a": "When two sibling components need to share or sync the same state. Key Interview Tip: Move useState to the closest common parent."
    },
    {
      "id": "m3-iq-11",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "Where are you allowed to call `useState()` according to the Rules of Hooks?",
      "a": "At the top level of a React function component or custom hook. Key Interview Tip: Hooks must run in the exact same order on every render."
    },
    {
      "id": "m3-iq-12",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "What is Stale State inside a `setTimeout` closure?",
      "a": "The callback captured an older render's state value instead of the latest. Key Interview Tip: Use functional updates `prev => ...` to read fresh state inside timers."
    },
    {
      "id": "m3-iq-13",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "Does calling `setCount(5)` when `count` is already `5` trigger a re-render?",
      "a": "No, React bails out using Object.is() comparison. Key Interview Tip: Identical values skip unnecessary re-renders."
    },
    {
      "id": "m3-iq-14",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "Why shouldn't you mirror a prop into `useState(props.value)` unnecessarily?",
      "a": "The state won't automatically update when the parent prop changes. Key Interview Tip: Keep a single source of truth whenever possible."
    },
    {
      "id": "m3-iq-15",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "What happens to local `useState` when a component unmounts?",
      "a": "Its state is destroyed and reset on next mount. Key Interview Tip: Unmounted components lose local state."
    },
    {
      "id": "m3-iq-16",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "How do you toggle a boolean state `isOpen` safely?",
      "a": "setIsOpen(prev => !prev). Key Interview Tip: Functional toggle guarantees accuracy."
    },
    {
      "id": "m3-iq-17",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "If `count` is 0 and one click runs `setCount(count + 1); setCount(count + 1);`, what is the final value?",
      "a": "1. Key Interview Tip: Both calls read snapshot 0 and schedule 0 + 1."
    },
    {
      "id": "m3-iq-18",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "If `count` is 0 and one click runs `setCount(c => c + 1); setCount(c => c + 1);`, what is the final value?",
      "a": "2. Key Interview Tip: Functional updates chain cleanly: 0 -> 1 -> 2."
    },
    {
      "id": "m3-iq-19",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "How do you update a nested object `user.address.pin` immutably?",
      "a": "setUser(prev => ({ ...prev, address: { ...prev.address, pin: '380001' } })). Key Interview Tip: Spread every nested level that changes."
    },
    {
      "id": "m3-iq-20",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "Does changing a normal local variable `let x = 0; x++` update the React screen?",
      "a": "No, React only re-renders when a state setter is called. Key Interview Tip: Use useState for values that affect the rendered UI."
    },
    {
      "id": "m3-iq-21",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "What is the difference between `setState(fn())` and `useState(fn)`?",
      "a": "`useState(fn)` calls fn once; `useState(fn())` calls fn on every render. Key Interview Tip: Pass the function reference without parentheses for lazy init."
    },
    {
      "id": "m3-iq-22",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Can a single React component call `useState` multiple times?",
      "a": "Yes, call useState once per independent piece of state. Key Interview Tip: Splitting unrelated state makes updates cleaner."
    },
    {
      "id": "m3-iq-23",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "When does `console.log(count)` right after `setCount(count + 1)` show the new value?",
      "a": "It still logs the OLD value because state updates apply on the next render. Key Interview Tip: State updates are scheduled for the next render snapshot."
    },
    {
      "id": "m3-iq-24",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Which is better: storing `fullName` in state or computing `firstName + ' ' + lastName`?",
      "a": "Computing it during render (Derived State). Key Interview Tip: Avoid redundant state that can go out of sync."
    },
    {
      "id": "m3-iq-25",
      "moduleId": "m3",
      "moduleNumber": 3,
      "moduleLabel": "Module 3: State & useState",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "How do you reset a state object back to its initial default?",
      "a": "Keep `const INITIAL = {...}` outside and call `setForm(INITIAL)`. Key Interview Tip: Reusing an initial constant keeps resets clean."
    }
  ],
  "m4": [
    {
      "id": "m4-iq-1",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "How are event names written in React JSX?",
      "a": "camelCase (onClick, onChange, onSubmit). Key Interview Tip: React events use camelCase."
    },
    {
      "id": "m4-iq-2",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "What is a SyntheticEvent in React?",
      "a": "A cross-browser wrapper around the browser's native event. Key Interview Tip: It provides a consistent event API across all browsers."
    },
    {
      "id": "m4-iq-3",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "What does `e.target.value` return inside an `<input onChange={...} />`?",
      "a": "The current text inside the input field. Key Interview Tip: e.target is the DOM input element."
    },
    {
      "id": "m4-iq-4",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "What happens if you write `<button onClick={handleClick()}>Save</button>`?",
      "a": "handleClick executes immediately during render instead of on click. Key Interview Tip: Pass `onClick={handleClick}` without parentheses."
    },
    {
      "id": "m4-iq-5",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "How do you pass an argument `id` to an event handler safely?",
      "a": "onClick={() => handleDelete(id)}. Key Interview Tip: Wrap the call inside an arrow function."
    },
    {
      "id": "m4-iq-6",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "What does `e.preventDefault()` do inside a form's `onSubmit`?",
      "a": "Stops the browser from reloading the page. Key Interview Tip: Default HTML form submission triggers a full page reload."
    },
    {
      "id": "m4-iq-7",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "What does `e.stopPropagation()` do?",
      "a": "Stops the event from bubbling up to parent elements. Key Interview Tip: Use it when a child button is inside a clickable parent card."
    },
    {
      "id": "m4-iq-8",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What is Event Bubbling?",
      "a": "An event fires on the innermost target first, then propagates up through parents. Key Interview Tip: Most React events bubble upward."
    },
    {
      "id": "m4-iq-9",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "How do you listen to an event during the Capturing phase in React?",
      "a": "Append Capture: onClickCapture={handler}. Key Interview Tip: React provides Capture variants like onClickCapture."
    },
    {
      "id": "m4-iq-10",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What does `e.type` tell you on a SyntheticEvent?",
      "a": "The event type string (e.g., 'click', 'change', 'submit'). Key Interview Tip: e.type returns the name of the triggered event."
    },
    {
      "id": "m4-iq-11",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "What is the difference between `e.target` and `e.currentTarget`?",
      "a": "e.target is the clicked element; e.currentTarget is the element with the handler attached. Key Interview Tip: Useful when handling clicks on parent containers."
    },
    {
      "id": "m4-iq-12",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "When should you extract an inline handler into a separate named function?",
      "a": "When the logic is more than 1–2 lines or reused in multiple places. Key Interview Tip: Separate handlers keep JSX clean and readable."
    },
    {
      "id": "m4-iq-13",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Which event fires on every keystroke inside a controlled `<input>` in React?",
      "a": "onChange. Key Interview Tip: In React, onChange fires immediately as the user types."
    },
    {
      "id": "m4-iq-14",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "Which event fires when a user presses a key down on an input?",
      "a": "onKeyDown. Key Interview Tip: Check `e.key === 'Enter'` inside onKeyDown."
    },
    {
      "id": "m4-iq-15",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "How do you detect the Enter key inside `onKeyDown`?",
      "a": "if (e.key === 'Enter') { ... }. Key Interview Tip: e.key gives the readable key name like 'Enter' or 'Escape'."
    },
    {
      "id": "m4-iq-16",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "Can you pass both custom arguments and the event object `e`?",
      "a": "Yes: onClick={(e) => handleEdit(e, item.id)}. Key Interview Tip: Forward `e` from the arrow function parameter."
    },
    {
      "id": "m4-iq-17",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "In React, does returning `false` from an event handler stop default behavior?",
      "a": "No — you must explicitly call `e.preventDefault()`. Key Interview Tip: Always call e.preventDefault() explicitly."
    },
    {
      "id": "m4-iq-18",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "Which event fires when a user moves their mouse over an element?",
      "a": "onMouseEnter / onMouseOver. Key Interview Tip: React uses standard DOM mouse event names in camelCase."
    },
    {
      "id": "m4-iq-19",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Which event fires when an input loses focus?",
      "a": "onBlur. Key Interview Tip: onBlur is great for showing field validation after the user leaves an input."
    },
    {
      "id": "m4-iq-20",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "Which event fires when an input gains focus?",
      "a": "onFocus. Key Interview Tip: Pair onFocus and onBlur for focus state."
    },
    {
      "id": "m4-iq-21",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Can you attach `onClick` directly to a custom component `<MyCard onClick={fn} />`?",
      "a": "Only if MyCard accepts the `onClick` prop and passes it to a DOM element inside. Key Interview Tip: Custom components receive props; DOM elements attach real listeners."
    },
    {
      "id": "m4-iq-22",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "Where does React 17+ attach its root event delegation listener?",
      "a": "On the React root container (`#root`), not `document`. Key Interview Tip: Root delegation makes multiple React trees coexist cleanly."
    },
    {
      "id": "m4-iq-23",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "What does `e.target.name` return on `<input name='email' />`?",
      "a": "'email'. Key Interview Tip: Great for handling multiple form inputs with one handler."
    },
    {
      "id": "m4-iq-24",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "How do you prevent double form submissions while a request is loading?",
      "a": "Disable the submit button (`disabled={isSubmitting}`). Key Interview Tip: Disable button during pending async work."
    },
    {
      "id": "m4-iq-25",
      "moduleId": "m4",
      "moduleNumber": 4,
      "moduleLabel": "Module 4: Event Handling",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Which event is best for submitting a form (handles both button click and Enter key)?",
      "a": "`<form onSubmit={handleSubmit}>`. Key Interview Tip: Form onSubmit handles both Enter key and Submit button clicks."
    }
  ],
  "m5": [
    {
      "id": "m5-iq-1",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "What is Conditional Rendering in React?",
      "a": "Showing different UI elements based on state or props conditions. Key Interview Tip: Just like JS conditions, React renders UI matching current state."
    },
    {
      "id": "m5-iq-2",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "What does `<div>{0 && <Badge />}</div>` render on screen?",
      "a": "0. Key Interview Tip: React renders the number 0! Always write `count > 0 && <Badge />`."
    },
    {
      "id": "m5-iq-3",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "What does returning `null` from a React component do?",
      "a": "Renders nothing to the DOM cleanly. Key Interview Tip: Returning null is the official way to hide a component."
    },
    {
      "id": "m5-iq-4",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "When is the Early Return pattern best?",
      "a": "When handling top-level states like Loading, Error, or Unauthorized before main JSX. Key Interview Tip: Early return keeps main JSX flat and easy to read."
    },
    {
      "id": "m5-iq-5",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "Which operator is cleanest for choosing between two inline UI branches?",
      "a": "Ternary operator (`isLoggedIn ? <Dashboard /> : <Login />`). Key Interview Tip: Ternary is a valid JS expression inside {}."
    },
    {
      "id": "m5-iq-6",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "How do you implement a Show/Hide toggle button with `useState`?",
      "a": "const [show, setShow] = useState(false); setShow(prev => !prev);. Key Interview Tip: Flip the boolean state and render `{show && <Panel />}`."
    },
    {
      "id": "m5-iq-7",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What does React render for `{false}`, `{null}`, and `{undefined}`?",
      "a": "Nothing at all. Key Interview Tip: React ignores booleans, null, and undefined."
    },
    {
      "id": "m5-iq-8",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "How do you fix the `{items.length && <List />}` zero-rendering bug?",
      "a": "{items.length > 0 && <List />}. Key Interview Tip: Convert the left side to a true boolean."
    },
    {
      "id": "m5-iq-9",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "What are the 3 essential UI states for any async data screen?",
      "a": "Loading, Empty (or Error), and Success. Key Interview Tip: Handle all 3 so users never stare at a blank screen."
    },
    {
      "id": "m5-iq-10",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "Can you use `if / else` statements BEFORE the `return` statement of a component?",
      "a": "Yes, standard JS if/else works freely outside JSX. Key Interview Tip: You just cannot place raw `if` directly inside JSX {}."
    },
    {
      "id": "m5-iq-11",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "Why should you avoid deeply nested ternaries (`a ? b ? c : d : e`)?",
      "a": "They are hard to read and debug; extract a helper or use early returns. Key Interview Tip: Readability matters for human-crafted code."
    },
    {
      "id": "m5-iq-12",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "What does `{!!count && <Badge />}` evaluate to when `count` is `0`?",
      "a": "false (renders nothing). Key Interview Tip: Double bang `!!` converts 0 to boolean false."
    },
    {
      "id": "m5-iq-13",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "How do you conditionally render a button's text between 'Save' and 'Saving...'?",
      "a": "{isSaving ? 'Saving...' : 'Save'}. Key Interview Tip: Ternary handles both text states cleanly."
    },
    {
      "id": "m5-iq-14",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "If a component returns `null`, do its parent's hooks still work normally?",
      "a": "Yes, returning null only skips rendering that child's DOM output. Key Interview Tip: Returning null is completely safe."
    },
    {
      "id": "m5-iq-15",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "What does `isAdmin ? <AdminPanel /> : null` do?",
      "a": "Renders AdminPanel only when isAdmin is true, otherwise nothing. Key Interview Tip: Equivalent to `{isAdmin && <AdminPanel />}` when isAdmin is boolean."
    },
    {
      "id": "m5-iq-16",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Which is better for rendering a fallback message when `users.length === 0`?",
      "a": "if (users.length === 0) return <p>No users found.</p>;. Key Interview Tip: Friendly empty states improve UX dramatically."
    },
    {
      "id": "m5-iq-17",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "Can you assign JSX to a variable using `if / else` and render `{content}`?",
      "a": "Yes: let content = <Login />; if (user) content = <Home />; return <div>{content}</div>;. Key Interview Tip: JSX elements are regular JS values."
    },
    {
      "id": "m5-iq-18",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "What does `{'' && <Alert />}` render?",
      "a": "Nothing (empty string is falsy and prints nothing). Key Interview Tip: Empty string renders nothing, unlike 0."
    },
    {
      "id": "m5-iq-19",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "How do you conditionally disable a button?",
      "a": "<button disabled={isLoading}>Submit</button>. Key Interview Tip: HTML boolean attribute `disabled` takes a JS boolean."
    },
    {
      "id": "m5-iq-20",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "What happens if you put a Hook (`useState`) AFTER an early `if (loading) return ...`?",
      "a": "Violates Rules of Hooks and causes a React error!. Key Interview Tip: Always declare all Hooks at the very top BEFORE any early return!"
    },
    {
      "id": "m5-iq-21",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "How do you show a badge only when `status === 'pro'`?",
      "a": "{status === 'pro' && <ProBadge />}. Key Interview Tip: Use strict equality `===` with `&&`."
    },
    {
      "id": "m5-iq-22",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "What does `{error ? <ErrorBox msg={error} /> : <SuccessBox />}` do when `error` is `''`?",
      "a": "Renders <SuccessBox />. Key Interview Tip: Empty string is falsy, so the ternary picks the second branch."
    },
    {
      "id": "m5-iq-23",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "Why use an object lookup map (`const VIEWS = { home: <Home />, about: <About /> }`)?",
      "a": "Clean alternative to long if/else chains for multi-tab views. Key Interview Tip: Lookup maps keep multi-branch rendering super clean."
    },
    {
      "id": "m5-iq-24",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "What does `{isOpen && <Modal />}` do when `isOpen` switches from `true` to `false`?",
      "a": "Unmounts <Modal /> and resets its internal state. Key Interview Tip: Conditional removal unmounts the component completely."
    },
    {
      "id": "m5-iq-25",
      "moduleId": "m5",
      "moduleNumber": 5,
      "moduleLabel": "Module 5: Conditional Rendering",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "If you want to hide a component visually while KEEPING its internal state, what should you use?",
      "a": "CSS visibility/display toggle instead of unmounting. Key Interview Tip: Unmounting destroys state; CSS hiding preserves it."
    }
  ],
  "m6": [
    {
      "id": "m6-iq-1",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "Which array method is standard for rendering a list of items in React?",
      "a": "map(). Key Interview Tip: map() returns a new array of JSX elements."
    },
    {
      "id": "m6-iq-2",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "Why does React require a unique `key` prop on list items?",
      "a": "So React can identify which items changed, were added, or removed cleanly. Key Interview Tip: Keys act as permanent name-tags during reconciliation."
    },
    {
      "id": "m6-iq-3",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "Why is using array `index` as a `key` risky in editable lists?",
      "a": "Deleting or reordering shifts indices and mixes up component state. Key Interview Tip: Use stable unique IDs like `item.id` instead."
    },
    {
      "id": "m6-iq-4",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "Why does `items.map(x => { <li key={x.id}>{x.name}</li> })` render nothing?",
      "a": "Curly braces {} require an explicit `return` statement (or use parentheses `()`). Key Interview Tip: Arrow functions with `{}` need `return`."
    },
    {
      "id": "m6-iq-5",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "What is the safe way to generate a unique ID for a new client-side list item?",
      "a": "crypto.randomUUID(). Key Interview Tip: Generate the ID once when creating the item, never inside JSX key={...}."
    },
    {
      "id": "m6-iq-6",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "Why is `key={Math.random()}` inside JSX a major bug?",
      "a": "Every render creates a brand new key, unmounting and destroying state every time. Key Interview Tip: Keys must remain stable across renders."
    },
    {
      "id": "m6-iq-7",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What happens when you call `items.sort()` directly on a React state array?",
      "a": "It mutates the original state array in place!. Key Interview Tip: Always copy first: `[...items].sort(...)` or `items.toSorted(...)`."
    },
    {
      "id": "m6-iq-8",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "What does `[1, 10, 9].sort()` return in JavaScript without a comparator?",
      "a": "[1, 10, 9] (alphabetical string sort!). Key Interview Tip: Pass `(a, b) => a - b` for numeric sorting."
    },
    {
      "id": "m6-iq-9",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "How do you sort strings alphabetically in a locale-safe way?",
      "a": "[...arr].sort((a, b) => a.name.localeCompare(b.name)). Key Interview Tip: localeCompare handles case and accents cleanly."
    },
    {
      "id": "m6-iq-10",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "Where must the `key` prop be placed when rendering a list of `<UserRow />` components?",
      "a": "Directly on `<UserRow key={user.id} />` inside `.map()`. Key Interview Tip: Keys belong on the outermost element returned by `.map()`."
    },
    {
      "id": "m6-iq-11",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "Can a child component read `props.key` inside its function body?",
      "a": "No — `props.key` is always `undefined`; pass `id={item.id}` separately if needed. Key Interview Tip: React reserves `key` for itself and does not forward it in props."
    },
    {
      "id": "m6-iq-12",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "How do you put a `key` on a Fragment when a list item returns two sibling elements?",
      "a": "<Fragment key={item.id}>...</Fragment>. Key Interview Tip: Import Fragment from 'react' to pass key."
    },
    {
      "id": "m6-iq-13",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "What cool trick happens when you change a component's `key` prop (e.g., `<Chat key={userId} />`)?",
      "a": "React unmounts the old instance and mounts a fresh one with reset state. Key Interview Tip: Changing key is the cleanest way to reset child state."
    },
    {
      "id": "m6-iq-14",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "Do keys need to be globally unique across the entire app?",
      "a": "No, only unique among sibling elements in the same list. Key Interview Tip: Two separate lists can safely reuse the same keys."
    },
    {
      "id": "m6-iq-15",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "How do you combine search filtering and rendering a list?",
      "a": "items.filter(x => x.name.toLowerCase().includes(q.toLowerCase())).map(x => <Row key={x.id} ... />). Key Interview Tip: Filter first, then map the matching items."
    },
    {
      "id": "m6-iq-16",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "After filtering a list, should you switch from `key={item.id}` to `key={index}`?",
      "a": "No! Always keep `key={item.id}` because the key belongs to the data item. Key Interview Tip: Stable IDs preserve state across filter changes."
    },
    {
      "id": "m6-iq-17",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "What warning appears in the console if you forget `key` in a `.map()` list?",
      "a": "Each child in a list should have a unique 'key' prop. Key Interview Tip: React warns in development whenever keys are missing."
    },
    {
      "id": "m6-iq-18",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "Why doesn't `forEach()` work inside JSX `{items.forEach(...)}`?",
      "a": "forEach() always returns `undefined` instead of an array of elements. Key Interview Tip: Always use `.map()` to return JSX elements."
    },
    {
      "id": "m6-iq-19",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "How do you sort numbers in descending order safely?",
      "a": "[...nums].sort((a, b) => b - a). Key Interview Tip: `b - a` puts larger numbers first."
    },
    {
      "id": "m6-iq-20",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "What is ES2023's non-mutating alternative to `.sort()`?",
      "a": "toSorted(). Key Interview Tip: `items.toSorted(...)` returns a new sorted array without mutating."
    },
    {
      "id": "m6-iq-21",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "When IS using `index` as a key acceptable?",
      "a": "Only when the list is 100% static, never reordered, filtered, or edited, and has no IDs. Key Interview Tip: Static read-only lists with no state are the only exception."
    },
    {
      "id": "m6-iq-22",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "If two siblings share the same `key='1'`, what happens?",
      "a": "React logs a duplicate key warning and can render/update rows incorrectly. Key Interview Tip: Duplicate keys break reconciliation."
    },
    {
      "id": "m6-iq-23",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "How do you render a friendly message if a filtered list has 0 matches?",
      "a": "{filtered.length === 0 ? <p>No matches</p> : filtered.map(...)}. Key Interview Tip: An empty array `[]` is truthy in JS, so check `.length === 0`."
    },
    {
      "id": "m6-iq-24",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "Should you mutate objects inside `.map()` while rendering?",
      "a": "No, keep rendering pure and read-only. Key Interview Tip: Never mutate state during render."
    },
    {
      "id": "m6-iq-25",
      "moduleId": "m6",
      "moduleNumber": 6,
      "moduleLabel": "Module 6: Lists & Keys",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "What does `items.slice(0, 5).map(...)` render?",
      "a": "Only the first 5 items without mutating `items`. Key Interview Tip: slice() returns a shallow slice safely."
    }
  ],
  "m7": [
    {
      "id": "m7-iq-1",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "What defines a Controlled Component in React forms?",
      "a": "Its value is stored in React state (`value` + `onChange`). Key Interview Tip: React state is the single source of truth for controlled inputs."
    },
    {
      "id": "m7-iq-2",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "How do you read the checked state of a `<input type='checkbox' />`?",
      "a": "e.target.checked. Key Interview Tip: Checkboxes use the boolean `checked` property."
    },
    {
      "id": "m7-iq-3",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "How do you handle multiple form inputs with ONE `handleChange` function?",
      "a": "Use `name` attributes and `[name]: type === 'checkbox' ? checked : value`. Key Interview Tip: Computed property `[name]` dynamically updates the matching state key."
    },
    {
      "id": "m7-iq-4",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "Why must you initialize controlled text input state as `''` instead of `undefined`?",
      "a": "Starting as undefined triggers the 'uncontrolled to controlled' React warning. Key Interview Tip: Always initialize controlled strings to `''`."
    },
    {
      "id": "m7-iq-5",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "What does `e.preventDefault()` do inside `handleSubmit(e)`?",
      "a": "Prevents the browser's default full-page reload on form submit. Key Interview Tip: Essential for SPA React forms."
    },
    {
      "id": "m7-iq-6",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "How do you access an uploaded file from `<input type='file' onChange={...} />`?",
      "a": "e.target.files[0]. Key Interview Tip: File inputs are always uncontrolled; read `e.target.files[0]`."
    },
    {
      "id": "m7-iq-7",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "How do you create a temporary browser preview URL for an uploaded image file?",
      "a": "URL.createObjectURL(file). Key Interview Tip: Remember to revoke it with URL.revokeObjectURL() when done."
    },
    {
      "id": "m7-iq-8",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "Why is React Hook Form popular for large production forms?",
      "a": "It minimizes re-renders using uncontrolled refs under the hood while giving clean validation. Key Interview Tip: Great performance and tiny boilerplate."
    },
    {
      "id": "m7-iq-9",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "Which hook from `react-hook-form` initializes a form?",
      "a": "useForm(). Key Interview Tip: Returns register, handleSubmit, formState: { errors }, etc."
    },
    {
      "id": "m7-iq-10",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "What does `{...register('email')}` do in React Hook Form?",
      "a": "Connects the input's name, ref, onChange, and onBlur to React Hook Form. Key Interview Tip: Spreads the necessary input props automatically."
    },
    {
      "id": "m7-iq-11",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What is Zod used for in React forms?",
      "a": "Declarative schema-based data validation (with great TypeScript/JS ergonomics). Key Interview Tip: Define rules once with `z.object({ ... })`."
    },
    {
      "id": "m7-iq-12",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "What does `z.coerce.number()` do in a Zod schema?",
      "a": "Converts HTML input string values like '21' into number 21 before validating. Key Interview Tip: HTML inputs always emit strings, so coerce is super handy."
    },
    {
      "id": "m7-iq-13",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "How do you validate that `password` and `confirmPassword` match in Zod?",
      "a": "Use `.refine(data => data.password === data.confirmPassword, { path: ['confirmPassword'] })`. Key Interview Tip: .refine() supports cross-field validation cleanly."
    },
    {
      "id": "m7-iq-14",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "Which resolver connects a Zod schema to React Hook Form?",
      "a": "zodResolver(schema) from @hookform/resolvers/zod. Key Interview Tip: Pass `resolver: zodResolver(schema)` into `useForm()`."
    },
    {
      "id": "m7-iq-15",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "How do you control a `<select>` dropdown in React?",
      "a": "Pass `value={selected}` and `onChange={e => setSelected(e.target.value)}` on `<select>`. Key Interview Tip: React uses `value` on the `<select>` tag itself."
    },
    {
      "id": "m7-iq-16",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "How do you control a group of `<input type='radio' />` buttons?",
      "a": "Give them the same `name`, and set `checked={plan === 'pro'}`. Key Interview Tip: Compare state against each radio's value in `checked`."
    },
    {
      "id": "m7-iq-17",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "What happens if you pass `value={name}` to an input WITHOUT an `onChange` handler?",
      "a": "The input becomes read-only (typing does nothing) and React logs a warning. Key Interview Tip: Controlled inputs always need both value and onChange (or readOnly)."
    },
    {
      "id": "m7-iq-18",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "What does `new FormData(e.currentTarget)` allow you to do?",
      "a": "Read all named form fields easily on submit without useState for every input. Key Interview Tip: Great for simple uncontrolled forms."
    },
    {
      "id": "m7-iq-19",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "How do you allow selecting multiple files in `<input type='file' />`?",
      "a": "Add the `multiple` attribute and use `Array.from(e.target.files)`. Key Interview Tip: `multiple` enables multi-file selection."
    },
    {
      "id": "m7-iq-20",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "How do you check an uploaded file's size is under 2 MB?",
      "a": "if (file.size > 2 * 1024 * 1024) { ... }. Key Interview Tip: `file.size` is measured in bytes."
    },
    {
      "id": "m7-iq-21",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "What does `schema.safeParse(data)` return in Zod?",
      "a": "`{ success: true, data }` or `{ success: false, error }` without throwing. Key Interview Tip: safeParse avoids needing try/catch."
    },
    {
      "id": "m7-iq-22",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "In React, how does `<textarea>` differ from plain HTML?",
      "a": "React `<textarea>` uses a `value` prop instead of children text. Key Interview Tip: Consistent with `<input value={...} />`."
    },
    {
      "id": "m7-iq-23",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "How do you reset a React Hook Form after successful submit?",
      "a": "Call `reset()` returned by `useForm()`. Key Interview Tip: useForm provides a built-in reset() helper."
    },
    {
      "id": "m7-iq-24",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Why should you validate forms on BOTH frontend and backend?",
      "a": "Frontend gives instant UX feedback; backend enforces real security. Key Interview Tip: Never trust client-only validation for security."
    },
    {
      "id": "m7-iq-25",
      "moduleId": "m7",
      "moduleNumber": 7,
      "moduleLabel": "Module 7: Forms & Zod Validation",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "How do you manage a multi-checkbox array (e.g., skills) in state?",
      "a": "Add value if checked, filter it out if unchecked. Key Interview Tip: Toggle membership immutably with spread and filter."
    }
  ],
  "m8": [
    {
      "id": "m8-iq-1",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What is `useEffect` designed for in React?",
      "a": "Synchronizing a component with external systems (timers, DOM listeners, APIs). Key Interview Tip: Side effects interact with things outside React rendering."
    },
    {
      "id": "m8-iq-2",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "When does `useEffect(() => { ... })` with NO dependency array run?",
      "a": "After EVERY render. Key Interview Tip: Omitting the array runs the effect after every commit."
    },
    {
      "id": "m8-iq-3",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "When does `useEffect(() => { ... }, [])` with an empty array run?",
      "a": "Once after the initial mount (and cleanup on unmount). Key Interview Tip: Empty [] means no reactive dependencies."
    },
    {
      "id": "m8-iq-4",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "When does `useEffect(() => { ... }, [userId])` run?",
      "a": "On mount, and whenever `userId` changes. Key Interview Tip: React compares each dependency with Object.is()."
    },
    {
      "id": "m8-iq-5",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "Why is returning a cleanup function from `useEffect` important?",
      "a": "Prevents memory leaks by clearing timers, subscriptions, and event listeners. Key Interview Tip: Cleanup runs before the next effect and on unmount."
    },
    {
      "id": "m8-iq-6",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "Why can't you write `useEffect(async () => { ... }, [])` directly?",
      "a": "An async function returns a Promise, but useEffect expects either nothing or a cleanup function. Key Interview Tip: Define an inner `async function load()` inside the effect instead."
    },
    {
      "id": "m8-iq-7",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "How do you prevent API race conditions when fetching data inside `useEffect`?",
      "a": "Use a boolean `let ignore = false` flag and set `ignore = true` in cleanup (or AbortController). Key Interview Tip: Ignoring stale responses ensures only the latest request updates state."
    },
    {
      "id": "m8-iq-8",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "What causes an infinite loop in `useEffect`?",
      "a": "Updating a state variable that is in the dependency array unconditionally (or omitting the array). Key Interview Tip: Render -> Effect -> setState -> Render -> infinite loop!"
    },
    {
      "id": "m8-iq-9",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "Why does React Strict Mode run `useEffect` twice on mount in development?",
      "a": "To help you detect missing cleanup functions early. Key Interview Tip: Strict Mode only double-invokes in development mode."
    },
    {
      "id": "m8-iq-10",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "When do you NOT need `useEffect`?",
      "a": "When transforming data for rendering or handling user click events. Key Interview Tip: Compute derived state during render and handle clicks in event handlers."
    },
    {
      "id": "m8-iq-11",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "How do you clean up a `setInterval` created inside `useEffect`?",
      "a": "return () => clearInterval(id);. Key Interview Tip: Always clear intervals in the cleanup function."
    },
    {
      "id": "m8-iq-12",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "How do you clean up a `window.addEventListener('resize', fn)`?",
      "a": "return () => window.removeEventListener('resize', fn);. Key Interview Tip: Pass the exact same handler reference to removeEventListener."
    },
    {
      "id": "m8-iq-13",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "What are the 3 phases of a React component lifecycle?",
      "a": "Mount, Update, Unmount. Key Interview Tip: Components mount, re-render on updates, and unmount."
    },
    {
      "id": "m8-iq-14",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "What is the difference between `useEffect` and `useLayoutEffect`?",
      "a": "useLayoutEffect runs synchronously BEFORE browser paint (for DOM measurements); useEffect runs AFTER paint. Key Interview Tip: Prefer useEffect unless measuring layout to avoid visual flicker."
    },
    {
      "id": "m8-iq-15",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "Which ESLint rule helps catch missing `useEffect` dependencies?",
      "a": "react-hooks/exhaustive-deps. Key Interview Tip: Never blindly silence exhaustive-deps warnings — fix the underlying logic."
    },
    {
      "id": "m8-iq-16",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "If an effect depends on a state value `count` and updates it every second, how do you avoid re-creating the interval every second?",
      "a": "Use a functional updater `setCount(c => c + 1)` so `count` is not needed in deps. Key Interview Tip: Functional updaters remove the dependency on current state."
    },
    {
      "id": "m8-iq-17",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "What happens to an effect's cleanup function when a dependency `[userId]` changes from 1 to 2?",
      "a": "Cleanup for userId=1 runs FIRST, then the new effect for userId=2 runs. Key Interview Tip: React always cleans up the previous effect before running the next."
    },
    {
      "id": "m8-iq-18",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "Where should you trigger a POST request when a user clicks 'Submit Order'?",
      "a": "Inside the `onClick` / `onSubmit` event handler — NOT inside `useEffect`. Key Interview Tip: User-triggered actions belong in event handlers."
    },
    {
      "id": "m8-iq-19",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "Why are libraries like TanStack Query or SWR recommended over raw `useEffect` for data fetching?",
      "a": "They handle caching, deduplication, retries, race conditions, and loading states automatically. Key Interview Tip: Real-world apps benefit hugely from dedicated data-fetching libraries."
    },
    {
      "id": "m8-iq-20",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "How do you update the browser tab title whenever `unreadCount` changes?",
      "a": "useEffect(() => { document.title = `(${unreadCount}) Inbox`; }, [unreadCount]);. Key Interview Tip: Syncing with browser APIs like document.title is a classic useEffect use case."
    },
    {
      "id": "m8-iq-21",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "Can a single component have multiple `useEffect` hooks?",
      "a": "Yes — separate unrelated side effects into separate useEffect hooks. Key Interview Tip: One effect per concern keeps code clean and maintainable."
    },
    {
      "id": "m8-iq-22",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "What is a Stale Closure inside `useEffect`?",
      "a": "An effect with `[]` reading a state variable that changed later, still seeing its initial value. Key Interview Tip: Include needed values in deps or use functional state updaters."
    },
    {
      "id": "m8-iq-23",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "Does `useEffect` run on the server during Server-Side Rendering (SSR)?",
      "a": "No, effects only run in the browser on the client. Key Interview Tip: Browser APIs like `window` are safe inside useEffect."
    },
    {
      "id": "m8-iq-24",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "What does `AbortController` do inside a fetch `useEffect` cleanup?",
      "a": "Cancels the in-flight HTTP request when the component unmounts or deps change. Key Interview Tip: Pass `{ signal: controller.signal }` to fetch() and call `controller.abort()` in cleanup."
    },
    {
      "id": "m8-iq-25",
      "moduleId": "m8",
      "moduleNumber": 8,
      "moduleLabel": "Module 8: useEffect & Lifecycle",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "If you want to reset child form state when `userId` changes, what is cleaner than `useEffect`?",
      "a": "Pass `key={userId}` to the child component. Key Interview Tip: Changing `key` resets state declaratively without an extra render pass."
    }
  ],
  "m9": [
    {
      "id": "m9-iq-1",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "High",
      "q": "What object does `useRef(initialValue)` return?",
      "a": "A mutable object `{ current: initialValue }` that persists across renders. Key Interview Tip: Access or update the stored value via `.current`."
    },
    {
      "id": "m9-iq-2",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "High",
      "q": "Does changing `ref.current` trigger a React re-render?",
      "a": "No — mutating `.current` never triggers a re-render. Key Interview Tip: That's the core difference between useRef and useState."
    },
    {
      "id": "m9-iq-3",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "High",
      "q": "How do you attach a ref to an `<input>` element to focus it?",
      "a": "const inputRef = useRef(null); <input ref={inputRef} /> then `inputRef.current?.focus()`. Key Interview Tip: React sets `inputRef.current` to the DOM node after mount."
    },
    {
      "id": "m9-iq-4",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "High",
      "q": "How do you smoothly scroll to a section using a ref?",
      "a": "sectionRef.current?.scrollIntoView({ behavior: 'smooth' }). Key Interview Tip: scrollIntoView is a built-in DOM method on elements."
    },
    {
      "id": "m9-iq-5",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "High",
      "q": "Why is `useRef` ideal for storing a `setInterval` timer ID?",
      "a": "It persists across re-renders without causing an unnecessary re-render when set. Key Interview Tip: Great for Stopwatch Start/Stop controls."
    },
    {
      "id": "m9-iq-6",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "High",
      "q": "How do you pass a `ref` to a custom child component in **React 19**?",
      "a": "Pass `ref` directly as a regular prop: `function TextField({ label, ref })`. Key Interview Tip: React 19 eliminated the need for forwardRef boilerplate!"
    },
    {
      "id": "m9-iq-7",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "High",
      "q": "How was a `ref` passed to a custom child component in **React 18**?",
      "a": "Wrap the child in `forwardRef((props, ref) => ...)`. Key Interview Tip: React 18 required forwardRef to receive `ref`."
    },
    {
      "id": "m9-iq-8",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "High",
      "q": "What is `useImperativeHandle` used for?",
      "a": "Customizing/limiting the exact methods a parent can call on a child's ref (e.g., only `focus()` and `clear()`). Key Interview Tip: Protects child DOM internals by exposing a clean imperative API."
    },
    {
      "id": "m9-iq-9",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "High",
      "q": "When should you use `useState` instead of `useRef`?",
      "a": "Whenever changing the value must update what the user sees on screen. Key Interview Tip: Visible UI data -> useState; silent mutable value/DOM handle -> useRef."
    },
    {
      "id": "m9-iq-10",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "High",
      "q": "What is `inputRef.current` BEFORE the component finishes mounting (during initial render)?",
      "a": "null (its initial value). Key Interview Tip: Always access DOM refs inside event handlers or useEffect, not during render."
    },
    {
      "id": "m9-iq-11",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "High",
      "q": "How can you track the previous render's value of a prop or state?",
      "a": "Store it in a `useRef` updated inside `useEffect` (custom `usePrevious` hook). Key Interview Tip: Classic useRef pattern for comparing prev vs current values."
    },
    {
      "id": "m9-iq-12",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "High",
      "q": "What new feature did React 19 add to **ref callbacks** (`ref={(node) => ...}`)?",
      "a": "Ref callbacks can return a cleanup function that runs when the element unmounts. Key Interview Tip: Just like useEffect cleanup, ref callbacks can now clean up cleanly."
    },
    {
      "id": "m9-iq-13",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "Should you read or write `ref.current` directly during the render body (outside handlers/effects)?",
      "a": "No — except lazy initialization, reading/writing refs during render breaks component purity. Key Interview Tip: Keep render pure; touch refs in event handlers or effects."
    },
    {
      "id": "m9-iq-14",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Razorpay",
        "Meta"
      ],
      "importance": "Important",
      "q": "How do you control a `<video>` element's play/pause in React?",
      "a": "Attach `videoRef` and call `videoRef.current.play()` or `.pause()`. Key Interview Tip: Imperative media APIs are a prime use case for useRef."
    },
    {
      "id": "m9-iq-15",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Zomato",
        "Paytm"
      ],
      "importance": "Important",
      "q": "How do you measure an element's width/height in pixels?",
      "a": "`boxRef.current.getBoundingClientRect()` inside `useEffect` or `useLayoutEffect`. Key Interview Tip: getBoundingClientRect() returns exact rendered dimensions."
    },
    {
      "id": "m9-iq-16",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Microsoft",
        "Wipro"
      ],
      "importance": "Important",
      "q": "What happens to `myRef.current` when a component re-renders due to state change?",
      "a": "It keeps its exact stored value (unlike a normal `let` variable which resets). Key Interview Tip: Normal local variables reset on every render; refs persist."
    },
    {
      "id": "m9-iq-17",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Atlassian",
        "TCS"
      ],
      "importance": "Important",
      "q": "Why shouldn't you use `useRef` to manually change text (`divRef.current.innerText = 'Hi'`)?",
      "a": "It fights React's Virtual DOM — use state and JSX instead!. Key Interview Tip: Let React own DOM content; use refs only for imperative escape hatches."
    },
    {
      "id": "m9-iq-18",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Meta",
        "Infosys"
      ],
      "importance": "Important",
      "q": "What happens to a DOM `ref.current` when that element unmounts?",
      "a": "React sets `ref.current` back to `null`. Key Interview Tip: Always use optional chaining `ref.current?.focus()`."
    },
    {
      "id": "m9-iq-19",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Paytm",
        "Swiggy"
      ],
      "importance": "Important",
      "q": "How do you store a dynamic list of DOM refs (e.g., for 20 list items)?",
      "a": "Use a single `useRef(new Map())` and a ref callback `ref={el => map.set(id, el)}`. Key Interview Tip: Never call Hooks inside loops; a Map inside one ref scales cleanly."
    },
    {
      "id": "m9-iq-20",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Wipro",
        "Flipkart"
      ],
      "importance": "Important",
      "q": "What is the difference between a normal variable `let timerId` inside a component and `useRef(null)`?",
      "a": "`let timerId` resets to undefined on every re-render; `useRef` preserves it across renders. Key Interview Tip: Refs survive re-renders."
    },
    {
      "id": "m9-iq-21",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "TCS",
        "Amazon"
      ],
      "importance": "Important",
      "q": "How do you focus the first invalid field when a form fails validation?",
      "a": "Check fields in order and call `emailRef.current?.focus()` on the first invalid one. Key Interview Tip: Great accessibility and UX polish!"
    },
    {
      "id": "m9-iq-22",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Infosys",
        "Razorpay"
      ],
      "importance": "Important",
      "q": "Can `useRef` hold a function, object, or array?",
      "a": "Yes — `.current` can hold any JavaScript value. Key Interview Tip: useRef is a general-purpose mutable box."
    },
    {
      "id": "m9-iq-23",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Swiggy",
        "Zomato"
      ],
      "importance": "Important",
      "q": "When using `useImperativeHandle(ref, () => ({ focus, clear }), [])`, what can the parent access?",
      "a": "Only `.focus()` and `.clear()`, not the raw underlying `<input>` DOM node. Key Interview Tip: Encapsulates the child's internal DOM."
    },
    {
      "id": "m9-iq-24",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Flipkart",
        "Microsoft"
      ],
      "importance": "Important",
      "q": "How do you track how many times a component has rendered without causing extra renders?",
      "a": "Increment `renderCountRef.current += 1` inside `useEffect`. Key Interview Tip: Updating state on every render would cause an infinite loop!"
    },
    {
      "id": "m9-iq-25",
      "moduleId": "m9",
      "moduleNumber": 9,
      "moduleLabel": "Module 9: useRef & DOM Access",
      "companies": [
        "Amazon",
        "Atlassian"
      ],
      "importance": "Important",
      "q": "What is the safest way to clear a timer stored in `timerRef.current`?",
      "a": "clearInterval(timerRef.current); timerRef.current = null;. Key Interview Tip: Clear the interval and reset `.current` to null."
    }
  ]
};
