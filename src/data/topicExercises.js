// Three topic-specific questions with four distinct answer choices per lesson.
export const TOPIC_EXERCISES = {
  "m0-t1": [
    {
      "id": "m0-t1-q1",
      "prompt": "What kind of applications is the described library designed to help build?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about React is a JavaScript library for building…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about React is a JavaScript library for building…)",
        "React is a JavaScript library for building user interfaces",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about React is a JavaScript library for building…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t1-q2",
      "prompt": "Which capability makes this library useful for interactive interfaces?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about React is especially useful for building…)",
        "React is especially useful for building interactive web applications where the UI changes based on data and user actions",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about React is especially useful for building…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about React is especially useful for building…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t1-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "Examples: E-Commerce Dashboard Admin Panel 1 Social Media Job Portal Learning Management System Travel Booking System A React application is generally built using reusable…",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Examples: E-Commerce Dashboard Admin Panel…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Examples: E-Commerce Dashboard Admin Panel…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Examples: E-Commerce Dashboard Admin Panel…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t2": [
    {
      "id": "m0-t2-q1",
      "prompt": "What kind of applications is the described library designed to help build?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about React is popular because it provides a…)",
        "React is popular because it provides a component-based and declarative approach to building UIs",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about React is popular because it provides a…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about React is popular because it provides a…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t2-q2",
      "prompt": "Which capability makes this library useful for interactive interfaces?",
      "options": [
        "Three important concepts are: Virtual DOM Component-Based Architecture Declarative UI 2",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Three important concepts are: Virtual DOM…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Three important concepts are: Virtual DOM…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Three important concepts are: Virtual DOM…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t2-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Three important concepts are: Virtual DOM…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Three important concepts are: Virtual DOM…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Three important concepts are: Virtual DOM…)",
        "Three important concepts are: Virtual DOM Component-Based Architecture"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t3": [
    {
      "id": "m0-t3-q1",
      "prompt": "What is the Virtual DOM in React?",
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
      "id": "m0-t3-q2",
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
      "id": "m0-t3-q3",
      "prompt": "What does React compare before applying interface changes?",
      "options": [
        "DOM means: Document Object Model When the browser loads HTML, it creates a representation of the document",
        "The browser changes the page automatically without running the supplied handler. (not the rule about DOM means: Document Object Model When the…)",
        "The value is stored only in a stylesheet and is unavailable to JavaScript. (not the rule about DOM means: Document Object Model When the…)",
        "The operation requires manual mutation of every DOM node and cannot use React. (not the rule about DOM means: Document Object Model When the…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t4": [
    {
      "id": "m0-t4-q1",
      "prompt": "How should a large interface be divided for reuse?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about React applications are divided into…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about React applications are divided into…)",
        "The value is available only through a global variable, not through component data. (not the rule about React applications are divided into…)",
        "React applications are divided into reusable components"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t4-q2",
      "prompt": "What is the main advantage of separating an interface into smaller pieces?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about React applications are divided into…)",
        "The value is available only through a global variable, not through component data. (not the rule about React applications are divided into…)",
        "React applications are divided into reusable components",
        "Data must always travel from the child to the parent without a callback. (not the rule about React applications are divided into…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t4-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about React applications are divided into…)",
        "React applications are divided into reusable components",
        "Data must always travel from the child to the parent without a callback. (not the rule about React applications are divided into…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about React applications are divided into…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t5": [
    {
      "id": "m0-t5-q1",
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
      "id": "m0-t5-q2",
      "prompt": "What does a developer describe in this rendering approach?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Declarative means: Example: {isLoggedIn ?)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Declarative means: Example: {isLoggedIn ?)",
        "Declarative means: Example: {isLoggedIn ?",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Declarative means: Example: {isLoggedIn ?)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t5-q3",
      "prompt": "How is the desired interface specified in this approach?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about ( 5 Dashboard ) : ( Please Login )} You…)",
        "( 5 Dashboard ) : ( Please Login )} You describe: If logged in Show Dashboard Otherwise Show Login You do not manually write DOM operations such as:…",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about ( 5 Dashboard ) : ( Please Login )} You…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about ( 5 Dashboard ) : ( Please Login )} You…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t6": [
    {
      "id": "m0-t6-q1",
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
      "id": "m0-t6-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about You generally decide how to structure your…)",
        "You generally decide how to structure your application and when to use the library",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about You generally decide how to structure your…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about You generally decide how to structure your…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t6-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Examples: React Lodash Axios React primarily focuses on building user interfaces",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Examples: React Lodash Axios React…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Examples: React Lodash Axios React…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Examples: React Lodash Axios React…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t7": [
    {
      "id": "m0-t7-q1",
      "prompt": "In an SPA (Single Page Application), how does navigation work?",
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
      "id": "m0-t7-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "SPA SPA means: Single Page Application The application can dynamically update its UI without requesting an entirely new HTML document for every navigation",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about SPA SPA means: Single Page Application The…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about SPA SPA means: Single Page Application The…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about SPA SPA means: Single Page Application The…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t7-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about SPA SPA means: Single Page Application The…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about SPA SPA means: Single Page Application The…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about SPA SPA means: Single Page Application The…)",
        "SPA SPA means: Single Page Application The application can dynamically update its UI without requesting an entirely new HTML document for every navigation"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t8": [
    {
      "id": "m0-t8-q1",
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
      "id": "m0-t8-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about MPA means: Multi Page Application…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about MPA means: Multi Page Application…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about MPA means: Multi Page Application…)",
        "MPA means: Multi Page Application Different pages are generally delivered as separate document responses"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t8-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about MPA means: Multi Page Application…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about MPA means: Multi Page Application…)",
        "MPA means: Multi Page Application Different pages are generally delivered as separate document responses",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about MPA means: Multi Page Application…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t9": [
    {
      "id": "m0-t9-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about An SPA can have: 8 / /products /about…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about An SPA can have: 8 / /products /about…)",
        "An SPA can have: 8 / /products /about /login /dashboard",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about An SPA can have: 8 / /products /about…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t9-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Feature SPA MPA Full document navigation…)",
        "Feature SPA MPA Full document navigation Less frequent Common UI updates Dynamic New page/document User experience App-like Traditional Routing Often client-side Often",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Feature SPA MPA Full document navigation…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Feature SPA MPA Full document navigation…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t9-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "An SPA can have: 8 / /products /about /login /dashboard",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about An SPA can have: 8 / /products /about…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about An SPA can have: 8 / /products /about…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about An SPA can have: 8 / /products /about…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t10": [
    {
      "id": "m0-t10-q1",
      "prompt": "What command checks if Node.js is installed on your system?",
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
      "id": "m0-t10-q2",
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
      "id": "m0-t10-q3",
      "prompt": "Where can JavaScript execute when this runtime is installed?",
      "options": [
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Before working with modern React tooling,…)",
        "Before working with modern React tooling, you need Node.js",
        "It is a React component used only to render visible interface elements. (not the rule about Before working with modern React tooling,…)",
        "It is a database engine for storing application records. (not the rule about Before working with modern React tooling,…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t11": [
    {
      "id": "m0-t11-q1",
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
      "id": "m0-t11-q2",
      "prompt": "Which project-management tasks are handled by this command-line tool?",
      "options": [
        "Node Package Manager It is used to: Install packages Manage dependencies Run project scripts Manage JavaScript projects Example: Install a package: 9 Run a script",
        "It is a React component used only to render visible interface elements. (not the rule about Node Package Manager It is used to:…)",
        "It is a database engine for storing application records. (not the rule about Node Package Manager It is used to:…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Node Package Manager It is used to:…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t11-q3",
      "prompt": "What does a developer use this tool to manage?",
      "options": [
        "It is a React component used only to render visible interface elements. (not the rule about Node Package Manager It is used to:…)",
        "It is a database engine for storing application records. (not the rule about Node Package Manager It is used to:…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Node Package Manager It is used to:…)",
        "Node Package Manager It is used to: Install packages Manage dependencies Run project scripts Manage JavaScript projects Example: Install a package: 9 Run a script"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t12": [
    {
      "id": "m0-t12-q1",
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
      "id": "m0-t12-q2",
      "prompt": "Which tool provides the local development server and build workflow?",
      "options": [
        "It is a React component used only to render visible interface elements. (not the rule about Create React App Create React App was…)",
        "It is a database engine for storing application records. (not the rule about Create React App Create React App was…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Create React App Create React App was…)",
        "Create React App Create React App was historically a common tool for starting React applications"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t12-q3",
      "prompt": "What is the purpose of the development command in this setup?",
      "options": [
        "It is a database engine for storing application records. (not the rule about The traditional command was: For new React…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about The traditional command was: For new React…)",
        "The traditional command was: For new React projects, modern tooling such as Vite is generally preferred",
        "It is a React component used only to render visible interface elements. (not the rule about The traditional command was: For new React…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t13": [
    {
      "id": "m0-t13-q1",
      "prompt": "Which tool provides the local development server and build workflow?",
      "options": [
        "It is a database engine for storing application records. (not the rule about Vite is a modern frontend build tool that…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Vite is a modern frontend build tool that…)",
        "Vite is a modern frontend build tool that can be used to create React projects",
        "It is a React component used only to render visible interface elements. (not the rule about Vite is a modern frontend build tool that…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t13-q2",
      "prompt": "What is the purpose of the development command in this setup?",
      "options": [
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about It provides a fast development experience…)",
        "It provides a fast development experience with features such as: Fast startup Development server Hot Module Replacement Production builds Modern JavaScript tooling",
        "It is a React component used only to render visible interface elements. (not the rule about It provides a fast development experience…)",
        "It is a database engine for storing application records. (not the rule about It provides a fast development experience…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t13-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "It provides a fast development experience with features such as: Fast startup Development",
        "It is a React component used only to render visible interface elements. (not the rule about It provides a fast development experience…)",
        "It is a database engine for storing application records. (not the rule about It provides a fast development experience…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about It provides a fast development experience…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t14": [
    {
      "id": "m0-t14-q1",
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
      "id": "m0-t14-q2",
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
      "id": "m0-t14-q3",
      "prompt": "What command checks if Node.js is installed on your system?",
      "options": [
        "node -v",
        "npm start",
        "react -v",
        "vite --check"
      ],
      "correctIndex": 0,
      "hint": "Use the node CLI with the version flag."
    }
  ],
  "m0-t15": [
    {
      "id": "m0-t15-q1",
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
      "id": "m0-t15-q2",
      "prompt": "Which file mounts the React root into the DOM in Vite?",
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
      "id": "m0-t15-q3",
      "prompt": "What does `npm run dev` do in a Vite React project?",
      "options": [
        "Deletes node_modules",
        "Starts the local development server with HMR",
        "Deploys to production",
        "Compiles Python scripts"
      ],
      "correctIndex": 1,
      "hint": "dev runs the Vite development server."
    }
  ],
  "m0-t16": [
    {
      "id": "m0-t16-q1",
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
      "id": "m0-t16-q2",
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
      "id": "m0-t16-q3",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about src/ Most application code goes inside:…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about src/ Most application code goes inside:…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about src/ Most application code goes inside:…)",
        "src/ Most application code goes inside: src/ Example: src/ components/ pages/ assets/ App.jsx main.jsx App.jsx The main application component commonly starts here"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t17": [
    {
      "id": "m0-t17-q1",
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
      "id": "m0-t17-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Vite provides an HTML entry point…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Vite provides an HTML entry point…)",
        "Vite provides an HTML entry point containing the root element",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Vite provides an HTML entry point…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t17-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about React renders the application inside this…)",
        "React renders the application inside this element",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about React renders the application inside this…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about React renders the application inside this…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t18": [
    {
      "id": "m0-t18-q1",
      "prompt": "What is `package.json` used for?",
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
      "id": "m0-t18-q2",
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
      "id": "m0-t18-q3",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about package.json contains project information,…)",
        "package.json contains project information, dependencies, and scripts",
        "It is a React component used only to render visible interface elements. (not the rule about package.json contains project information,…)",
        "It is a database engine for storing application records. (not the rule about package.json contains project information,…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t19": [
    {
      "id": "m0-t19-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser",
        "It is a React component used only to render visible interface elements. (not the rule about Inside the project: Example terminal…)",
        "It is a database engine for storing application records. (not the rule about Inside the project: Example terminal…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Inside the project: Example terminal…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t19-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "It is a React component used only to render visible interface elements. (not the rule about Inside the project: Example terminal…)",
        "It is a database engine for storing application records. (not the rule about Inside the project: Example terminal…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Inside the project: Example terminal…)",
        "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t19-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "It is a database engine for storing application records. (not the rule about Inside the project: Example terminal…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Inside the project: Example terminal…)",
        "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser",
        "It is a React component used only to render visible interface elements. (not the rule about Inside the project: Example terminal…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t20": [
    {
      "id": "m0-t20-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Before learning React, you should…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Before learning React, you should…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Before learning React, you should…)",
        "Before learning React, you should understand modern JavaScript"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t20-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Important concepts: Arrow Functions…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Important concepts: Arrow Functions…)",
        "Important concepts: Arrow Functions Destructuring 14 Spread Rest Modules Array Methods Optional Chaining Nullish Coalescing Promises async/await",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Important concepts: Arrow Functions…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t20-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Important concepts: Arrow Functions…)",
        "Important concepts: Arrow Functions Destructuring 14 Spread Rest Modules Array Methods Optional Chaining",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Important concepts: Arrow Functions…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Important concepts: Arrow Functions…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t21": [
    {
      "id": "m0-t21-q1",
      "prompt": "Which arrow function implicitly returns `a + b`?",
      "options": [
        "const add = (a, b) => { a + b };",
        "const add = (a, b) -> a + b;",
        "const add = (a, b) => a + b;",
        "function => (a + b)"
      ],
      "correctIndex": 2,
      "hint": "Omitting curly braces {} gives an implicit return."
    },
    {
      "id": "m0-t21-q2",
      "prompt": "Which syntax provides a concise way to write a function?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Traditional function: return a + b; Arrow…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Traditional function: return a + b; Arrow…)",
        "Traditional function: return a + b; Arrow function: return a + b; Short form: Example: console.log(square(5)); Output: 25 Arrow functions are heavily used in React. Example",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Traditional function: return a + b; Arrow…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t21-q3",
      "prompt": "How can a function be expressed with a shorter syntax?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Traditional function: return a + b; Arrow…)",
        "Traditional function: return a + b; Arrow function: return a + b; Short form: Example: console.log(square(5)); Output: 25 Arrow functions are heavily used in React. Example",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Traditional function: return a + b; Arrow…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Traditional function: return a + b; Arrow…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t22": [
    {
      "id": "m0-t22-q1",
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
      "id": "m0-t22-q2",
      "prompt": "How can selected properties be assigned to variables from an object?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Example: name: \"Mitul\", age: 25, city:…)",
        "Example: name: \"Mitul\", age: 25, city: \"Surat\" console.log(name); console.log(age); console.log(city); Output: Mitul 25 Surat React uses destructuring frequently with props",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Example: name: \"Mitul\", age: 25, city:…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Example: name: \"Mitul\", age: 25, city:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t22-q3",
      "prompt": "What does destructuring let a developer extract from an object?",
      "options": [
        "Example: name: \"Mitul\", age: 25, city: \"Surat\" console.log(name); console.log(age); console.log(city); Output: Mitul 25 Surat React uses destructuring frequently with props",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Example: name: \"Mitul\", age: 25, city:…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Example: name: \"Mitul\", age: 25, city:…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Example: name: \"Mitul\", age: 25, city:…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t23": [
    {
      "id": "m0-t23-q1",
      "prompt": "How can values be assigned from specific positions in an array?",
      "options": [
        "console.log(first); console.log(second); console.log(third); Output: Red Blue Green",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about console.log(first); console.log(second);…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about console.log(first); console.log(second);…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about console.log(first); console.log(second);…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t23-q2",
      "prompt": "What does this syntax extract from an array?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about console.log(first); console.log(second);…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about console.log(first); console.log(second);…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about console.log(first); console.log(second);…)",
        "console.log(first); console.log(second); console.log(third); Output: Red Blue Green"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t23-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about console.log(first); console.log(second);…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about console.log(first); console.log(second);…)",
        "console.log(first); console.log(second); console.log(third); Output: Red Blue Green",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about console.log(first); console.log(second);…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t24": [
    {
      "id": "m0-t24-q1",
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
      "id": "m0-t24-q2",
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
      "id": "m0-t24-q3",
      "prompt": "What happens when the spread syntax is applied to an iterable or object?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Spread uses: ... It expands values. Array…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Spread uses: ... It expands values. Array…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Spread uses: ... It expands values. Array…)",
        "Spread uses: ... It expands values. Array console.log(newNumbers); Output: [1, 2, 3, 4, 5] Object name: \"Mitul\", 17 age: 25 ...user, age: 26 Result: { name: \"Mitul\", age: 26"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t25": [
    {
      "id": "m0-t25-q1",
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
      "id": "m0-t25-q2",
      "prompt": "How are multiple supplied arguments collected inside a function?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Rest parameters collect multiple arguments…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Rest parameters collect multiple arguments…)",
        "Rest parameters collect multiple arguments into an array",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Rest parameters collect multiple arguments…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t25-q3",
      "prompt": "What data structure receives the remaining function arguments?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Rest parameters collect multiple arguments…)",
        "Rest parameters collect multiple arguments into an array",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Rest parameters collect multiple arguments…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Rest parameters collect multiple arguments…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t26": [
    {
      "id": "m0-t26-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Modules allow code to be divided into…)",
        "Modules allow code to be divided into multiple files",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Modules allow code to be divided into…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Modules allow code to be divided into…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t26-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Modules allow code to be divided into multiple files",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Modules allow code to be divided into…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Modules allow code to be divided into…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Modules allow code to be divided into…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t26-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Modules allow code to be divided into…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Modules allow code to be divided into…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Modules allow code to be divided into…)",
        "Modules allow code to be divided into multiple files"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t27": [
    {
      "id": "m0-t27-q1",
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
      "id": "m0-t27-q2",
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
      "id": "m0-t27-q3",
      "prompt": "What does `0 || 10` evaluate to in JavaScript?",
      "options": [
        "10",
        "0",
        "null",
        "NaN"
      ],
      "correctIndex": 0,
      "hint": "Logical OR (||) treats 0 as falsy and returns the right side."
    }
  ],
  "m0-t28": [
    {
      "id": "m0-t28-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "greet.js return \"Hello\"; Import: 19 Default imports can use another local name"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t28-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "greet.js return \"Hello\"; Import: 19 Default imports can use another local name",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about greet.js return \"Hello\"; Import: 19…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t28-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "greet.js return \"Hello\"; Import: 19 Default imports can use another local name",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about greet.js return \"Hello\"; Import: 19…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about greet.js return \"Hello\"; Import: 19…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t29": [
    {
      "id": "m0-t29-q1",
      "prompt": "How do you import a default export `Header` from `./Header.jsx`?",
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
      "id": "m0-t29-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Large React applications contain many…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Large React applications contain many…)",
        "Large React applications contain many components",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Large React applications contain many…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t29-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Large React applications contain many…)",
        "Large React applications contain many components",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Large React applications contain many…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Large React applications contain many…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t30": [
    {
      "id": "m0-t30-q1",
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
      "id": "m0-t30-q2",
      "prompt": "What does the array transformation method return?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about map() creates a new array by transforming…)",
        "map() creates a new array by transforming each item",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about map() creates a new array by transforming…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about map() creates a new array by transforming…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t30-q3",
      "prompt": "How are the original array items transformed into a new collection?",
      "options": [
        "map() creates a new array by transforming each item",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about map() creates a new array by transforming…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about map() creates a new array by transforming…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about map() creates a new array by transforming…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t31": [
    {
      "id": "m0-t31-q1",
      "prompt": "Which array method keeps only elements that pass a condition?",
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
      "id": "m0-t31-q2",
      "prompt": "What does the spread operator `[...arr1, ...arr2]` do?",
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
      "id": "m0-t31-q3",
      "prompt": "How does the array method select items that meet a condition?",
      "options": [
        "filter() creates a new array containing matching elements",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about filter() creates a new array containing…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about filter() creates a new array containing…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about filter() creates a new array containing…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t32": [
    {
      "id": "m0-t32-q1",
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
      "id": "m0-t32-q2",
      "prompt": "What does the accumulator produce after processing the array?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about reduce() combines array values into a…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about reduce() combines array values into a…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about reduce() combines array values into a…)",
        "reduce() combines array values into a single result"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t32-q3",
      "prompt": "How are multiple array values combined into one result?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about reduce() combines array values into a…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about reduce() combines array values into a…)",
        "reduce() combines array values into a single result",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about reduce() combines array values into a…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t33": [
    {
      "id": "m0-t33-q1",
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
      "id": "m0-t33-q2",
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
      "id": "m0-t33-q3",
      "prompt": "Which array method keeps only elements that pass a condition?",
      "options": [
        "filter()",
        "map()",
        "push()",
        "splice()"
      ],
      "correctIndex": 0,
      "hint": "filter() returns a new array of matching items."
    }
  ],
  "m0-t34": [
    {
      "id": "m0-t34-q1",
      "prompt": "What does `const city = user?.address?.city ?? 'Ahmedabad'` do if `user` is null?",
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
      "id": "m0-t34-q2",
      "prompt": "What happens when a property in the access path is missing?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Optional chaining allows you to safely…)",
        "Optional chaining allows you to safely access nested properties when an intermediate value may be null or undefined",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Optional chaining allows you to safely…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Optional chaining allows you to safely…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t34-q3",
      "prompt": "How can nested values be accessed without throwing on nullish intermediates?",
      "options": [
        "Optional chaining allows you to safely access nested properties when an intermediate value may be null or undefined",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Optional chaining allows you to safely…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Optional chaining allows you to safely…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Optional chaining allows you to safely…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t35": [
    {
      "id": "m0-t35-q1",
      "prompt": "What happens when a property in the access path is missing?",
      "options": [
        "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about name: \"Mitul\" user.login?.(); If login…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t35-q2",
      "prompt": "How can nested values be accessed without throwing on nullish intermediates?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t35-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about name: \"Mitul\" user.login?.(); If login…)",
        "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about name: \"Mitul\" user.login?.(); If login…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t36": [
    {
      "id": "m0-t36-q1",
      "prompt": "What happens when a property in the access path is missing?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { name: \"Mitul\"…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about { name: \"Mitul\"…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { name: \"Mitul\"…)",
        "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t36-q2",
      "prompt": "How can nested values be accessed without throwing on nullish intermediates?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about { name: \"Mitul\"…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { name: \"Mitul\"…)",
        "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { name: \"Mitul\"…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t36-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { name: \"Mitul\"…)",
        "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { name: \"Mitul\"…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about { name: \"Mitul\"…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t37": [
    {
      "id": "m0-t37-q1",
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
      "id": "m0-t37-q2",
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
      "id": "m0-t37-q3",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about || uses the right side when the left side…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about || uses the right side when the left side…)",
        "|| uses the right side when the left side is falsy",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about || uses the right side when the left side…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t39": [
    {
      "id": "m0-t39-q1",
      "prompt": "What happens when a property in the access path is missing?",
      "options": [
        "profile: { name: \"Mitul\" 26 user.profile?.name ??",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about profile: { name: \"Mitul\" 26…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about profile: { name: \"Mitul\" 26…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about profile: { name: \"Mitul\" 26…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t39-q2",
      "prompt": "How can nested values be accessed without throwing on nullish intermediates?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about profile: { name: \"Mitul\" 26…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about profile: { name: \"Mitul\" 26…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about profile: { name: \"Mitul\" 26…)",
        "profile: { name: \"Mitul\" 26 user.profile?.name ??"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t39-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about profile: { name: \"Mitul\" 26…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about profile: { name: \"Mitul\" 26…)",
        "profile: { name: \"Mitul\" 26 user.profile?.name ??",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about profile: { name: \"Mitul\" 26…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t40": [
    {
      "id": "m0-t40-q1",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Modern React applications frequently…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Modern React applications frequently…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Modern React applications frequently…)",
        "Modern React applications frequently communicate with APIs"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t40-q2",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A Promise represents the eventual result…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A Promise represents the eventual result…)",
        "A Promise represents the eventual result of an asynchronous operation",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A Promise represents the eventual result…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t40-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A Promise can be in states such as:…)",
        "A Promise can be in states such as: Pending Fulfilled or Pending 27 Rejected",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A Promise can be in states such as:…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A Promise can be in states such as:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t41": [
    {
      "id": "m0-t41-q1",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about if (success) { resolve(\"Data loaded\");…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t41-q2",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about if (success) { resolve(\"Data loaded\");…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t41-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about if (success) { resolve(\"Data loaded\");…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about if (success) { resolve(\"Data loaded\");…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t43": [
    {
      "id": "m0-t43-q1",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "Promises allow JavaScript to handle this asynchronous operation",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Promises allow JavaScript to handle this…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Promises allow JavaScript to handle this…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Promises allow JavaScript to handle this…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t43-q2",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about React applications frequently request data…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about React applications frequently request data…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about React applications frequently request data…)",
        "React applications frequently request data from: Backend API Database API Authentication API Payment API Third-party API Example: React API Request Server Database"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t43-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Promises allow JavaScript to handle this…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Promises allow JavaScript to handle this…)",
        "Promises allow JavaScript to handle this asynchronous operation",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Promises allow JavaScript to handle this…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t44": [
    {
      "id": "m0-t44-q1",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about async/await provides another syntax for…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about async/await provides another syntax for…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about async/await provides another syntax for…)",
        "async/await provides another syntax for working with Promises"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t44-q2",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about async/await provides another syntax for…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about async/await provides another syntax for…)",
        "async/await provides another syntax for working with Promises",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about async/await provides another syntax for…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t44-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about async/await provides another syntax for…)",
        "async/await provides another syntax for working with Promises",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about async/await provides another syntax for…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about async/await provides another syntax for…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t45": [
    {
      "id": "m0-t45-q1",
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
      "id": "m0-t45-q2",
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
      "id": "m0-t45-q3",
      "prompt": "What is the Rest parameter syntax in a function `function sum(...nums)`?",
      "options": [
        "Spreads an object into CSS",
        "Collects remaining arguments into an array",
        "Deletes extra parameters",
        "Creates a Promise"
      ],
      "correctIndex": 1,
      "hint": "Rest (...) gathers multiple arguments into one array."
    }
  ],
  "m0-t46": [
    {
      "id": "m0-t46-q1",
      "prompt": "Which keyword pauses inside an `async` function until a Promise resolves?",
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
      "id": "m0-t46-q2",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about await waits for a Promise to settle inside…)",
        "await waits for a Promise to settle inside an async function. 30 Example: resolve({ name: \"Mitul\", age: 25 console.log(user); loadUser(); Output after the Promise resolves: {",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about await waits for a Promise to settle inside…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about await waits for a Promise to settle inside…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t46-q3",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "await waits for a Promise to settle inside an async function. 30 Example: resolve({ name: \"Mitul\", age: 25 console.log(user); loadUser(); Output after the Promise resolves: {",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about await waits for a Promise to settle inside…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about await waits for a Promise to settle inside…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about await waits for a Promise to settle inside…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t47": [
    {
      "id": "m0-t47-q1",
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
      "id": "m0-t47-q2",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "Use try...catch . try { \"https://example.com/api/users\" console.log(data); console.log(\"Error:\", error); 31 Concept: try API request Success → continue Error catch",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Use try...catch . try {…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Use try...catch . try {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Use try...catch . try {…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t47-q3",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Use try...catch . try {…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Use try...catch . try {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Use try...catch . try {…)",
        "Use try...catch . try { \"https://example.com/api/users\" console.log(data); console.log(\"Error:\", error); 31 Concept: try API request Success → continue Error catch"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t48": [
    {
      "id": "m0-t48-q1",
      "prompt": "What does `fetch(url)` return?",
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
      "id": "m0-t48-q2",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A common API pattern: try {…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A common API pattern: try {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A common API pattern: try {…)",
        "A common API pattern: try { \"https://example.com/api/users\" console.log(users); console.error(error); The flow is: fetch() Promise await response.json()"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t48-q3",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A common API pattern: try {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A common API pattern: try {…)",
        "A common API pattern: try { \"https://example.com/api/users\" console.log(users); console.error(error); The flow is: fetch() Promise await response.json()",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A common API pattern: try {…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t49": [
    {
      "id": "m0-t49-q1",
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
      "id": "m0-t49-q2",
      "prompt": "How can code handle a result that may arrive later?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Promise Syntax async/await .then() await…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Promise Syntax async/await .then() await…)",
        "Promise Syntax async/await .then() await .catch() try...catch Chain-based More sequential-looking Useful Useful Both work with Promises async/await is Promise-based Example",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Promise Syntax async/await .then() await…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t49-q3",
      "prompt": "What does the asynchronous syntax do while waiting for a result?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Promise Syntax async/await .then() await…)",
        "Promise Syntax async/await .then() await .catch() try...catch Chain-based More sequential-looking Useful Useful Both work with Promises async/await is Promise-based Example",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Promise Syntax async/await .then() await…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Promise Syntax async/await .then() await…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t50": [
    {
      "id": "m0-t50-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A common React application flow will…)",
        "A common React application flow will eventually look like: 33 React Component API Request Backend Database API Response State Update React Re-renders Updated UI",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A common React application flow will…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A common React application flow will…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t50-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "A common React application flow will eventually look like: 33 React Component API Request Backend Database API Response State Update React Re-renders Updated UI",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A common React application flow will…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A common React application flow will…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A common React application flow will…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t50-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about A common React application flow will…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about A common React application flow will…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about A common React application flow will…)",
        "A common React application flow will eventually look like: 33 React Component API Request Backend Database API Response State Update React Re-renders Updated UI"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t51": [
    {
      "id": "m0-t51-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 {product.name} ₹{product.price} ))} This small example already uses: React Component JavaScript…",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t51-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 {product.name} ₹{product.price} ))} This small example already uses: React"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t51-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)",
        "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 {product.name} ₹{product.price} ))} This small example already uses: React Component JavaScript…",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about { id: 1, name: \"Laptop\", price: 80000 {…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t52": [
    {
      "id": "m0-t52-q1",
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
      "id": "m0-t52-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Imagine an API returns: user: { profile: {…)",
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Imagine an API returns: user: { profile: {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Imagine an API returns: user: { profile: {…)",
        "Imagine an API returns: user: { profile: { name: \"Mitul\" You can safely access: 35 response.user?.profile?.name ??"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t52-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The operation blocks the browser until the server finishes and cannot be awaited. (not the rule about Imagine an API returns: user: { profile: {…)",
        "The response is written directly into a stylesheet instead of being returned to JavaScript. (not the rule about Imagine an API returns: user: { profile: {…)",
        "Imagine an API returns: user: { profile: { name: \"Mitul\" You can safely access: 35 response.user?.profile?.name ??",
        "The result is always available immediately, so asynchronous handling is unnecessary. (not the rule about Imagine an API returns: user: { profile: {…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t53": [
    {
      "id": "m0-t53-q1",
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
      "id": "m0-t53-q2",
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
      "id": "m0-t53-q3",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Arrow Function Destructuring Spread…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Arrow Function Destructuring Spread…)",
        "Arrow Function Destructuring Spread ...user Rest 36 Named Export Named Import Default Export Default Import map filter reduce Optional Chaining user?.profile?.name Nullish…",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Arrow Function Destructuring Spread…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t54": [
    {
      "id": "m0-t54-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Task 1 – React Setup Create a React…)",
        "Task 1 – React Setup Create a React project using Vite",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Task 1 – React Setup Create a React…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Task 1 – React Setup Create a React…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t54-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Task 3 – Safe User Data Create: profile: { name: \"Mitul\" Use: ?",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Task 3 – Safe User Data Create: profile: {…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Task 3 – Safe User Data Create: profile: {…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Task 3 – Safe User Data Create: profile: {…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t54-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about 39 to safely display: User Name: Mitul If…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about 39 to safely display: User Name: Mitul If…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about 39 to safely display: User Name: Mitul If…)",
        "39 to safely display: User Name: Mitul If the name does not exist, display: User Name: Guest Task 4 – API Promise Practice resolve([ \"Laptop\", \"Mouse\", \"Keyboard\" ]); Use…"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t55": [
    {
      "id": "m0-t55-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "🛍️ React Product Dashboard Create a basic React product dashboard",
        "It is a React component used only to render visible interface elements. (not the rule about 🛍️ React Product Dashboard Create a basic…)",
        "It is a database engine for storing application records. (not the rule about 🛍️ React Product Dashboard Create a basic…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about 🛍️ React Product Dashboard Create a basic…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t55-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "It is a React component used only to render visible interface elements. (not the rule about Create: App Navbar ProductList ProductCard…)",
        "It is a database engine for storing application records. (not the rule about Create: App Navbar ProductList ProductCard…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about Create: App Navbar ProductList ProductCard…)",
        "Create: App Navbar ProductList ProductCard Footer Product"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t55-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "It is a database engine for storing application records. (not the rule about 🛍️ React Product Dashboard Create a basic…)",
        "It is a CSS styling feature that runs only after the browser renders the page. (not the rule about 🛍️ React Product Dashboard Create a basic…)",
        "🛍️ React Product Dashboard Create a basic React product dashboard",
        "It is a React component used only to render visible interface elements. (not the rule about 🛍️ React Product Dashboard Create a basic…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m0-t56": [
    {
      "id": "m0-t56-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about After completing this module, you should…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about After completing this module, you should…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about After completing this module, you should…)",
        "After completing this module, you should be able to: Explain what React is"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t56-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Understand component-based architecture)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Understand component-based architecture)",
        "Understand component-based architecture",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Understand component-based architecture)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m0-t56-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Understand why Vite is commonly used for…)",
        "Understand why Vite is commonly used for modern React projects",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Understand why Vite is commonly used for…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Understand why Vite is commonly used for…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t1": [
    {
      "id": "m1-t1-q1",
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
      "id": "m1-t1-q2",
      "prompt": "Why is JSX safer against XSS attacks by default?",
      "options": [
        "JSX disables JavaScript",
        "JSX blocks all strings",
        "React escapes embedded values before rendering to the DOM",
        "JSX encrypts HTML"
      ],
      "correctIndex": 2,
      "hint": "Embedded strings are escaped automatically."
    },
    {
      "id": "m1-t1-q3",
      "prompt": "Can you place an `if (...)` statement directly inside JSX `{ }`?",
      "options": [
        "No, only expressions like ternary (? :) or && are allowed",
        "Yes, any JS statement works",
        "Only inside <div>",
        "Only in class components"
      ],
      "correctIndex": 0,
      "hint": "Curly braces in JSX accept expressions, not statements."
    }
  ],
  "m1-t2": [
    {
      "id": "m1-t2-q1",
      "prompt": "What does JSX stand for?",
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
      "id": "m1-t2-q2",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JSX is not HTML and it is not a separate…)",
        "JSX is not HTML and it is not a separate programming language",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JSX is not HTML and it is not a separate…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about JSX is not HTML and it is not a separate…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t2-q3",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "It is syntax that is transformed into JavaScript before the browser executes the application",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about It is syntax that is transformed into…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about It is syntax that is transformed into…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about It is syntax that is transformed into…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t3": [
    {
      "id": "m1-t3-q1",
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
      "id": "m1-t3-q2",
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
      "id": "m1-t3-q3",
      "prompt": "How do you write a comment inside JSX markup?",
      "options": [
        "<!-- comment -->",
        "{/* comment */}",
        "// comment directly in JSX",
        "# comment"
      ],
      "correctIndex": 1,
      "hint": "Wrap a JS block comment inside curly braces {}."
    }
  ],
  "m1-t4": [
    {
      "id": "m1-t4-q1",
      "prompt": "Which is a common JSX mistake?",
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
      "id": "m1-t4-q2",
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
      "id": "m1-t4-q3",
      "prompt": "Which attribute replaces HTML's `for` on a `<label>` in JSX?",
      "options": [
        "htmlFor",
        "forInput",
        "labelFor",
        "targetFor"
      ],
      "correctIndex": 0,
      "hint": "for is a reserved loop keyword in JavaScript."
    }
  ],
  "m1-t5": [
    {
      "id": "m1-t5-q1",
      "prompt": "How do you embed a JavaScript expression inside JSX?",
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
      "id": "m1-t5-q2",
      "prompt": "Can you place an `if (...)` statement directly inside JSX `{ }`?",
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
      "id": "m1-t5-q3",
      "prompt": "Can you store JSX inside a normal JavaScript variable?",
      "options": [
        "No, JSX only works inside return",
        "Only with var",
        "Only in HTML files",
        "Yes: const heading = <h1>Hi</h1>;"
      ],
      "correctIndex": 3,
      "hint": "JSX evaluates to a regular JS object."
    }
  ],
  "m1-t6": [
    {
      "id": "m1-t6-q1",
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
      "id": "m1-t6-q2",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about A JSX expression returned by a component…)",
        "A JSX expression returned by a component must have one root element",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about A JSX expression returned by a component…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about A JSX expression returned by a component…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t6-q3",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "A JSX expression returned by a component must have one root element",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about A JSX expression returned by a component…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about A JSX expression returned by a component…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about A JSX expression returned by a component…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t7": [
    {
      "id": "m1-t7-q1",
      "prompt": "What is a React Fragment shorthand?",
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
      "id": "m1-t7-q2",
      "prompt": "When do you need `<React.Fragment key={id}>` instead of `<>`?",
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
      "id": "m1-t7-q3",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "A Fragment lets you group multiple JSX elements without adding an unnecessary element to the DOM",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about A Fragment lets you group multiple JSX…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about A Fragment lets you group multiple JSX…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about A Fragment lets you group multiple JSX…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t8": [
    {
      "id": "m1-t8-q1",
      "prompt": "How must void tags like `<img>` and `<input>` be written in JSX?",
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
      "id": "m1-t8-q2",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JSX requires elements to be properly closed)",
        "A full page refresh is required for every change to the rendered output. (not the rule about JSX requires elements to be properly closed)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JSX requires elements to be properly closed)",
        "JSX requires elements to be properly closed"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t8-q3",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "A full page refresh is required for every change to the rendered output. (not the rule about Elements with no children use a…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about Elements with no children use a…)",
        "Elements with no children use a self-closing tag",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about Elements with no children use a…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t9": [
    {
      "id": "m1-t9-q1",
      "prompt": "How do you conditionally apply a CSS class in JSX?",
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
      "id": "m1-t9-q2",
      "prompt": "Which attribute replaces HTML's `class` in JSX?",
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
      "id": "m1-t9-q3",
      "prompt": "What does `style={{ backgroundColor: '#0D6E5C' }}` set?",
      "options": [
        "A global stylesheet",
        "A className",
        "Inline CSS background-color",
        "An HTML id"
      ],
      "correctIndex": 2,
      "hint": "Hyphenated CSS properties become camelCase in JS style objects."
    }
  ],
  "m1-t10": [
    {
      "id": "m1-t10-q1",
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
      "id": "m1-t10-q2",
      "prompt": "Which attribute replaces HTML's `tabindex` in JSX?",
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
      "id": "m1-t10-q3",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Many JSX attributes use camelCase because…)",
        "Many JSX attributes use camelCase because JSX follows JavaScript property naming conventions",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Many JSX attributes use camelCase because…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Many JSX attributes use camelCase because…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t11": [
    {
      "id": "m1-t11-q1",
      "prompt": "How do you write a comment inside JSX markup?",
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
      "id": "m1-t11-q2",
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
      "id": "m1-t11-q3",
      "prompt": "Can you store JSX inside a normal JavaScript variable?",
      "options": [
        "Yes: const heading = <h1>Hi</h1>;",
        "No, JSX only works inside return",
        "Only with var",
        "Only in HTML files"
      ],
      "correctIndex": 0,
      "hint": "JSX evaluates to a regular JS object."
    }
  ],
  "m1-t12": [
    {
      "id": "m1-t12-q1",
      "prompt": "What is the correct syntax for inline styles in JSX?",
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
      "id": "m1-t12-q2",
      "prompt": "What does `style={{ backgroundColor: '#0D6E5C' }}` set?",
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
      "id": "m1-t12-q3",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about The JSX style attribute receives a…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about The JSX style attribute receives a…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about The JSX style attribute receives a…)",
        "The JSX style attribute receives a JavaScript object rather than a CSS string"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t13": [
    {
      "id": "m1-t13-q1",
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
      "id": "m1-t13-q2",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "A full page refresh is required for every change to the rendered output. (not the rule about String attributes can be written directly,…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about String attributes can be written directly,…)",
        "String attributes can be written directly, while JavaScript values are commonly placed inside braces",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about String attributes can be written directly,…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t13-q3",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about Using disabled by itself is equivalent to…)",
        "Using disabled by itself is equivalent to passing true for that boolean attribute",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about Using disabled by itself is equivalent to…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about Using disabled by itself is equivalent to…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t14": [
    {
      "id": "m1-t14-q1",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JavaScript objects and arrays can be used…)",
        "JavaScript objects and arrays can be used to provide data to JSX",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JavaScript objects and arrays can be used…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about JavaScript objects and arrays can be used…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t14-q2",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "name: \"Mitul\", age: 25, city: \"Ahmedabad\" {user.name} {user.age} {user.city} {skills[0]} {skills[1]} {skills[2]}",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t14-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about name: \"Mitul\", age: 25, city: \"Ahmedabad\"…)",
        "name: \"Mitul\", age: 25, city: \"Ahmedabad\" {user.name} {user.age} {user.city}"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t15": [
    {
      "id": "m1-t15-q1",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JSX can display different content using…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about JSX can display different content using…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JSX can display different content using…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t15-q2",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JSX can display different content using…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about JSX can display different content using…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JSX can display different content using…)",
        "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t15-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "A full page refresh is required for every change to the rendered output. (not the rule about JSX can display different content using…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about JSX can display different content using…)",
        "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about JSX can display different content using…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m1-t16": [
    {
      "id": "m1-t16-q1",
      "prompt": "Why must a React component return a single root element?",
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
      "id": "m1-t16-q2",
      "prompt": "What happens if you try to render a plain JS object `{ { a: 1 } }` directly in JSX?",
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
      "id": "m1-t16-q3",
      "prompt": "What does Babel compile JSX into behind the scenes?",
      "options": [
        "Raw SQL queries",
        "PHP templates",
        "Binary machine code",
        "React.createElement() / jsx() function calls"
      ],
      "correctIndex": 3,
      "hint": "JSX is syntactic sugar for React element creation calls."
    }
  ],
  "m1-t17": [
    {
      "id": "m1-t17-q1",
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
      "id": "m1-t17-q2",
      "prompt": "How should this markup feature be expressed in a React component?",
      "options": [
        "A full page refresh is required for every change to the rendered output. (not the rule about Forgetting to close an element: Self-close…)",
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about Forgetting to close an element: Self-close…)",
        "Forgetting to close an element: Self-close elements such as img, input, br, and hr",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about Forgetting to close an element: Self-close…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m1-t17-q3",
      "prompt": "Which rule keeps the returned interface valid JSX?",
      "options": [
        "The feature belongs in a CSS file and cannot be expressed in a React component. (not the rule about Multiple root elements: Wrap them in a…)",
        "Multiple root elements: Wrap them in a parent element or Fragment",
        "The browser treats the expression as plain text and never evaluates it as UI. (not the rule about Multiple root elements: Wrap them in a…)",
        "A full page refresh is required for every change to the rendered output. (not the rule about Multiple root elements: Wrap them in a…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t1": [
    {
      "id": "m2-t1-q1",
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
      "id": "m2-t1-q2",
      "prompt": "How should a large interface be divided for reuse?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about A component is a reusable UI block in React)",
        "The value is available only through a global variable, not through component data. (not the rule about A component is a reusable UI block in React)",
        "A component is a reusable UI block in React",
        "Data must always travel from the child to the parent without a callback. (not the rule about A component is a reusable UI block in React)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t1-q3",
      "prompt": "What is the main advantage of separating an interface into smaller pieces?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Instead of writing the same UI again and…)",
        "Instead of writing the same UI again and again, we create a component once and reuse it wherever we need it",
        "Data must always travel from the child to the parent without a callback. (not the rule about Instead of writing the same UI again and…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Instead of writing the same UI again and…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t2": [
    {
      "id": "m2-t2-q1",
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
      "id": "m2-t2-q2",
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
      "id": "m2-t2-q3",
      "prompt": "How should a large interface be divided for reuse?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Basic Syntax Content Example Use the…)",
        "Basic Syntax Content Example Use the component: Important Component names should normally start with an uppercase letter",
        "Data must always travel from the child to the parent without a callback. (not the rule about Basic Syntax Content Example Use the…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Basic Syntax Content Example Use the…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t3": [
    {
      "id": "m2-t3-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "Mitul Full Stack Developer The UserCard component can be reused multiple times",
        "Data must always travel from the child to the parent without a callback. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "The value is available only through a global variable, not through component data. (not the rule about Mitul Full Stack Developer The UserCard…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t3-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "The value is available only through a global variable, not through component data. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "Mitul Full Stack Developer The UserCard component can be reused multiple times"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t3-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "The value is available only through a global variable, not through component data. (not the rule about Mitul Full Stack Developer The UserCard…)",
        "Mitul Full Stack Developer The UserCard component can be reused multiple times",
        "Data must always travel from the child to the parent without a callback. (not the rule about Mitul Full Stack Developer The UserCard…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t4": [
    {
      "id": "m2-t4-q1",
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
      "id": "m2-t4-q2",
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
      "id": "m2-t4-q3",
      "prompt": "Can a component render itself or nest other components inside its JSX?",
      "options": [
        "Yes, components can freely nest other components",
        "No, only App can render components",
        "Only 2 levels deep",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "Component trees can nest as deeply as needed."
    }
  ],
  "m2-t5": [
    {
      "id": "m2-t5-q1",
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
      "id": "m2-t5-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about React components should follow proper…)",
        "The value is available only through a global variable, not through component data. (not the rule about React components should follow proper…)",
        "React components should follow proper naming conventions",
        "Data must always travel from the child to the parent without a callback. (not the rule about React components should follow proper…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t5-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about 4 Rule 1 — Start with uppercase Correct:…)",
        "4 Rule 1 — Start with uppercase Correct: Incorrect: Rule 2 — Use PascalCase Recommended: Avoid: Rule 3 — Component name should describe its purpose Good: Not recommended: 5",
        "Data must always travel from the child to the parent without a callback. (not the rule about 4 Rule 1 — Start with uppercase Correct:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about 4 Rule 1 — Start with uppercase Correct:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t6": [
    {
      "id": "m2-t6-q1",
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
      "id": "m2-t6-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Component composition means building a…)",
        "Component composition means building a larger UI by combining smaller components",
        "Data must always travel from the child to the parent without a callback. (not the rule about Component composition means building a…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Component composition means building a…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t6-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Example Now combine them: 6 This is component composition",
        "Data must always travel from the child to the parent without a callback. (not the rule about Example Now combine them: 6 This is…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Example Now combine them: 6 This is…)",
        "The value is available only through a global variable, not through component data. (not the rule about Example Now combine them: 6 This is…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t7": [
    {
      "id": "m2-t7-q1",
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
      "id": "m2-t7-q2",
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
      "id": "m2-t7-q3",
      "prompt": "Can a component render itself or nest other components inside its JSX?",
      "options": [
        "Yes, components can freely nest other components",
        "No, only App can render components",
        "Only 2 levels deep",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "Component trees can nest as deeply as needed."
    }
  ],
  "m2-t8": [
    {
      "id": "m2-t8-q1",
      "prompt": "What is One-Way Data Flow in React?",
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
      "id": "m2-t8-q2",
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
      "id": "m2-t8-q3",
      "prompt": "Can a child component directly modify `props.title = 'New'`?",
      "options": [
        "No, props are strictly read-only (immutable)",
        "Yes, anytime",
        "Only in functional components",
        "Only if title is a string"
      ],
      "correctIndex": 0,
      "hint": "Never mutate props directly."
    }
  ],
  "m2-t9": [
    {
      "id": "m2-t9-q1",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Props are passed like HTML attributes. 8…)",
        "The value is available only through a global variable, not through component data. (not the rule about Props are passed like HTML attributes. 8…)",
        "Props are passed like HTML attributes. 8 Example Output: Mitul",
        "Data must always travel from the child to the parent without a callback. (not the rule about Props are passed like HTML attributes. 8…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t9-q2",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Props are passed like HTML attributes. 8…)",
        "Props are passed like HTML attributes. 8 Example Output: Mitul",
        "Data must always travel from the child to the parent without a callback. (not the rule about Props are passed like HTML attributes. 8…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Props are passed like HTML attributes. 8…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t9-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "Props are passed like HTML attributes. 8 Example Output: Mitul",
        "Data must always travel from the child to the parent without a callback. (not the rule about Props are passed like HTML attributes. 8…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Props are passed like HTML attributes. 8…)",
        "The value is available only through a global variable, not through component data. (not the rule about Props are passed like HTML attributes. 8…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t10": [
    {
      "id": "m2-t10-q1",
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
      "id": "m2-t10-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about {props.name} Age: {props.age} Course:…)",
        "{props.name} Age: {props.age} Course: {props.course}",
        "Data must always travel from the child to the parent without a callback. (not the rule about {props.name} Age: {props.age} Course:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {props.name} Age: {props.age} Course:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t10-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "{props.name} Age: {props.age} Course: {props.course}",
        "Data must always travel from the child to the parent without a callback. (not the rule about {props.name} Age: {props.age} Course:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {props.name} Age: {props.age} Course:…)",
        "The value is available only through a global variable, not through component data. (not the rule about {props.name} Age: {props.age} Course:…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t11": [
    {
      "id": "m2-t11-q1",
      "prompt": "How do you pass a boolean prop `isVerified` as `true` in shorthand?",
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
      "id": "m2-t11-q2",
      "prompt": "How do you pass a number `25` as a prop (not the string '25')?",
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
      "id": "m2-t11-q3",
      "prompt": "Which data types can be passed as props in React?",
      "options": [
        "Only strings and numbers",
        "Only JSON strings",
        "Strings, numbers, booleans, arrays, objects, functions, and JSX",
        "Only primitive values"
      ],
      "correctIndex": 2,
      "hint": "Any valid JavaScript value can be passed as a prop."
    }
  ],
  "m2-t12": [
    {
      "id": "m2-t12-q1",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about Instead of writing: 10 {props.name}…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Instead of writing: 10 {props.name}…)",
        "The value is available only through a global variable, not through component data. (not the rule about Instead of writing: 10 {props.name}…)",
        "Instead of writing: 10 {props.name} {props.age} We can destructure props"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t12-q2",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {name} {age} This is cleaner and commonly used)",
        "The value is available only through a global variable, not through component data. (not the rule about {name} {age} This is cleaner and commonly used)",
        "{name} {age} This is cleaner and commonly used",
        "Data must always travel from the child to the parent without a callback. (not the rule about {name} {age} This is cleaner and commonly used)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t12-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Instead of writing: 10 {props.name}…)",
        "Instead of writing: 10 {props.name} {props.age} We can destructure props",
        "Data must always travel from the child to the parent without a callback. (not the rule about Instead of writing: 10 {props.name}…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Instead of writing: 10 {props.name}…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t13": [
    {
      "id": "m2-t13-q1",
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
      "id": "m2-t13-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {name} Price: ₹{price} Category: {category} 11)",
        "The value is available only through a global variable, not through component data. (not the rule about {name} Price: ₹{price} Category: {category} 11)",
        "{name} Price: ₹{price} Category: {category} 11",
        "Data must always travel from the child to the parent without a callback. (not the rule about {name} Price: ₹{price} Category: {category} 11)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t13-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about {name} Price: ₹{price} Category: {category} 11)",
        "{name} Price: ₹{price} Category: {category} 11",
        "Data must always travel from the child to the parent without a callback. (not the rule about {name} Price: ₹{price} Category: {category} 11)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {name} Price: ₹{price} Category: {category} 11)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t14": [
    {
      "id": "m2-t14-q1",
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
      "id": "m2-t14-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about You can provide a default value during…)",
        "You can provide a default value during destructuring",
        "Data must always travel from the child to the parent without a callback. (not the rule about You can provide a default value during…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about You can provide a default value during…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t14-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "If we pass: Output: Hello Mitul If we use: Output: Hello Guest Multiple Defaults name = \"Guest\", age = 18, city = \"Unknown\" {name} {age} {city} 12",
        "Data must always travel from the child to the parent without a callback. (not the rule about If we pass: Output: Hello Mitul If we use:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about If we pass: Output: Hello Mitul If we use:…)",
        "The value is available only through a global variable, not through component data. (not the rule about If we pass: Output: Hello Mitul If we use:…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t15": [
    {
      "id": "m2-t15-q1",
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
      "id": "m2-t15-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Props should not be modified by the child component",
        "Data must always travel from the child to the parent without a callback. (not the rule about Props should not be modified by the child…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Props should not be modified by the child…)",
        "The value is available only through a global variable, not through component data. (not the rule about Props should not be modified by the child…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t15-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about Incorrect props.name = \"Rahul\"; Do not…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Incorrect props.name = \"Rahul\"; Do not…)",
        "The value is available only through a global variable, not through component data. (not the rule about Incorrect props.name = \"Rahul\"; Do not…)",
        "Incorrect props.name = \"Rahul\"; Do not modify props"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t16": [
    {
      "id": "m2-t16-q1",
      "prompt": "What is the special prop used to pass nested JSX between opening and closing tags?",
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
      "id": "m2-t16-q2",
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
      "id": "m2-t16-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about React provides a special prop called:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about React provides a special prop called:…)",
        "The value is available only through a global variable, not through component data. (not the rule about React provides a special prop called:…)",
        "React provides a special prop called: children It contains the content placed between the opening and closing component tags"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t17": [
    {
      "id": "m2-t17-q1",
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
      "id": "m2-t17-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {children} Hello Mitul Output: Hello Mitul)",
        "The value is available only through a global variable, not through component data. (not the rule about {children} Hello Mitul Output: Hello Mitul)",
        "{children} Hello Mitul Output: Hello Mitul",
        "Data must always travel from the child to the parent without a callback. (not the rule about {children} Hello Mitul Output: Hello Mitul)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t17-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about {children} Hello Mitul Output: Hello Mitul)",
        "{children} Hello Mitul Output: Hello Mitul",
        "Data must always travel from the child to the parent without a callback. (not the rule about {children} Hello Mitul Output: Hello Mitul)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {children} Hello Mitul Output: Hello Mitul)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t18": [
    {
      "id": "m2-t18-q1",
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
      "id": "m2-t18-q2",
      "prompt": "How do you pass multiple elements via `children`?",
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
      "id": "m2-t18-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about {children} Product This is a product…)",
        "{children} Product This is a product description",
        "Data must always travel from the child to the parent without a callback. (not the rule about {children} Product This is a product…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about {children} Product This is a product…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t19": [
    {
      "id": "m2-t19-q1",
      "prompt": "Which prop name is conventional for a click callback passed to a custom button?",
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
      "id": "m2-t19-q2",
      "prompt": "What happens if you pass `<Button onClick={handleSave()} />` with parentheses?",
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
      "id": "m2-t19-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Example Click Me alert(\"Button clicked\"); Data flow: App handleClick function Button button click handleClick()",
        "Data must always travel from the child to the parent without a callback. (not the rule about Example Click Me alert(\"Button clicked\");…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Example Click Me alert(\"Button clicked\");…)",
        "The value is available only through a global variable, not through component data. (not the rule about Example Click Me alert(\"Button clicked\");…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t20": [
    {
      "id": "m2-t20-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Select User 16 console.log(name); Output…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Select User 16 console.log(name); Output…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Select User 16 console.log(name); Output…)",
        "Select User 16 console.log(name); Output after clicking: Mitul"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t20-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Select User 16 console.log(name); Output…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Select User 16 console.log(name); Output…)",
        "Select User 16 console.log(name); Output after clicking: Mitul",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Select User 16 console.log(name); Output…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t20-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Select User 16 console.log(name); Output…)",
        "Select User 16 console.log(name); Output after clicking: Mitul",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Select User 16 console.log(name); Output…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Select User 16 console.log(name); Output…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t21": [
    {
      "id": "m2-t21-q1",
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
      "id": "m2-t21-q2",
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
      "id": "m2-t21-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about It allows a child component to communicate…)",
        "The value is available only through a global variable, not through component data. (not the rule about It allows a child component to communicate…)",
        "It allows a child component to communicate an action back to the parent",
        "Data must always travel from the child to the parent without a callback. (not the rule about It allows a child component to communicate…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t22": [
    {
      "id": "m2-t22-q1",
      "prompt": "What is Prop Drilling?",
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
      "id": "m2-t22-q2",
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
      "id": "m2-t22-q3",
      "prompt": "How do you pass a JSX icon as a prop?",
      "options": [
        "<Button icon='<StarIcon />' />",
        "<Button icon={<StarIcon />} />",
        "<Button icon=StarIcon />",
        "<Button icon={StarIcon()} />"
      ],
      "correctIndex": 1,
      "hint": "JSX is a valid JS expression inside {}."
    }
  ],
  "m2-t23": [
    {
      "id": "m2-t23-q1",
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
      "id": "m2-t23-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "Small applications may not have a problem",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Small applications may not have a problem)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Small applications may not have a problem)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Small applications may not have a problem)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t23-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about But in large applications: App Component A…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about But in large applications: App Component A…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about But in large applications: App Component A…)",
        "But in large applications: App Component A Component B Component C Component D Component E Passing the same props through"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t24": [
    {
      "id": "m2-t24-q1",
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
      "id": "m2-t24-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about PropTypes is a development-time tool used…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about PropTypes is a development-time tool used…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about PropTypes is a development-time tool used…)",
        "PropTypes is a development-time tool used to describe the expected types of props"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t24-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about 19 It can help catch incorrect prop types…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about 19 It can help catch incorrect prop types…)",
        "19 It can help catch incorrect prop types during development",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about 19 It can help catch incorrect prop types…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t25": [
    {
      "id": "m2-t25-q1",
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
      "id": "m2-t25-q2",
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
      "id": "m2-t25-q3",
      "prompt": "What does `<UserCard {...user} />` do?",
      "options": [
        "Deletes user properties",
        "Creates an array of cards",
        "Spreads all properties of the `user` object as individual props",
        "Converts user to a string"
      ],
      "correctIndex": 2,
      "hint": "JSX prop spreading passes each key as a prop."
    }
  ],
  "m2-t26": [
    {
      "id": "m2-t26-q1",
      "prompt": "What is `PropTypes.string.isRequired` used for?",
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
      "id": "m2-t26-q2",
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
      "id": "m2-t26-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about You can mark a prop as required using:…)",
        "You can mark a prop as required using: .isRequired Example: User.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number.isRequired Now name and age are expected…",
        "Data must always travel from the child to the parent without a callback. (not the rule about You can mark a prop as required using:…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about You can mark a prop as required using:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t27": [
    {
      "id": "m2-t27-q1",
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
      "id": "m2-t27-q2",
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
      "id": "m2-t27-q3",
      "prompt": "How should a large interface be divided for reuse?",
      "options": [
        "name, age = 18, role = \"Student\", children, onSelect 21 {name} Age: {age} Role: {role} {children} Select UserCard.propTypes = { name",
        "Data must always travel from the child to the parent without a callback. (not the rule about name, age = 18, role = \"Student\",…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about name, age = 18, role = \"Student\",…)",
        "The value is available only through a global variable, not through component data. (not the rule about name, age = 18, role = \"Student\",…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t28": [
    {
      "id": "m2-t28-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "Data must always travel from the child to the parent without a callback. (not the rule about A React application can be structured like…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about A React application can be structured like…)",
        "The value is available only through a global variable, not through component data. (not the rule about A React application can be structured like…)",
        "A React application can be structured like this: App Navbar 22 Hero UserSection UserCard UserCard UserCard ProductSection ProductCard ProductCard ProductCard Footer Each…"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t28-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about A React application can be structured like…)",
        "The value is available only through a global variable, not through component data. (not the rule about A React application can be structured like…)",
        "A React application can be structured like this: App Navbar 22 Hero UserSection UserCard UserCard UserCard ProductSection",
        "Data must always travel from the child to the parent without a callback. (not the rule about A React application can be structured like…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t28-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about A React application can be structured like…)",
        "A React application can be structured like this: App Navbar 22 Hero UserSection UserCard UserCard UserCard ProductSection ProductCard ProductCard ProductCard Footer Each…",
        "Data must always travel from the child to the parent without a callback. (not the rule about A React application can be structured like…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about A React application can be structured like…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t29": [
    {
      "id": "m2-t29-q1",
      "prompt": "How do you pass a JSX icon as a prop?",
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
      "id": "m2-t29-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about ProductCard.jsx name, price, image, onBuy…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about ProductCard.jsx name, price, image, onBuy…)",
        "ProductCard.jsx name, price, image, onBuy {name} ₹{price} Buy Now 23 App.jsx console.log(\"Buying:\", productName); <ProductCard",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about ProductCard.jsx name, price, image, onBuy…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t29-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about ProductCard.jsx name, price, image, onBuy…)",
        "ProductCard.jsx name, price, image, onBuy {name} ₹{price} Buy Now 23 App.jsx console.log(\"Buying:\", productName); <ProductCard",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about ProductCard.jsx name, price, image, onBuy…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about ProductCard.jsx name, price, image, onBuy…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t30": [
    {
      "id": "m2-t30-q1",
      "prompt": "What is the main difference between a Component and a Prop?",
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
      "id": "m2-t30-q2",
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
      "id": "m2-t30-q3",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The value is available only through a global variable, not through component data. (not the rule about Component Reusable UI Props Data passed…)",
        "Component Reusable UI Props Data passed into that UI Example: Here: ProductCard → Component name → Prop price → Prop",
        "Data must always travel from the child to the parent without a callback. (not the rule about Component Reusable UI Props Data passed…)",
        "Every component must duplicate the same markup instead of sharing reusable pieces. (not the rule about Component Reusable UI Props Data passed…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t31": [
    {
      "id": "m2-t31-q1",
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
      "id": "m2-t31-q2",
      "prompt": "What are `props` in React?",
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
      "id": "m2-t31-q3",
      "prompt": "Why shouldn't you define a child component inside another component's render body?",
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
  "m2-t32": [
    {
      "id": "m2-t32-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Incorrect: 26 Click Correct: Click For…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Incorrect: 26 Click Correct: Click For…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Incorrect: 26 Click Correct: Click For…)",
        "Incorrect: 26 Click Correct: Click For arguments: Click"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t32-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Mistake 1 — Lowercase component name…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Mistake 1 — Lowercase component name…)",
        "Mistake 1 — Lowercase component name Prefer: Mistake 2 — Forgetting {} for JavaScript expressions Incorrect: Age: age Correct: Age: {age} Mistake 3 — Modifying",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Mistake 1 — Lowercase component name…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t32-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Incorrect: 26 Click Correct: Click For…)",
        "Incorrect: 26 Click Correct: Click For arguments: Click",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Incorrect: 26 Click Correct: Click For…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Incorrect: 26 Click Correct: Click For…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m2-t33": [
    {
      "id": "m2-t33-q1",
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
      "id": "m2-t33-q2",
      "prompt": "How does a parent provide information to a child component?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about The common direction of data flow is:…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about The common direction of data flow is:…)",
        "The common direction of data flow is: Parent Props Child Example: Data flow: 27 App name Profile This is called one-way data flow",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about The common direction of data flow is:…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m2-t33-q3",
      "prompt": "What is the correct direction for passing component data?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about The common direction of data flow is:…)",
        "The common direction of data flow is: Parent Props Child Example: Data flow: 27 App name Profile This is called one-way data flow",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about The common direction of data flow is:…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about The common direction of data flow is:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t1": [
    {
      "id": "m3-t1-q1",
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
      "id": "m3-t1-q2",
      "prompt": "Does changing a normal local variable `let x = 0; x++` update the React screen?",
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
      "id": "m3-t1-q3",
      "prompt": "What is Derived State?",
      "options": [
        "State stored in Redux",
        "State fetched from SQL",
        "A global window variable",
        "A value calculated directly during render from existing state/props"
      ],
      "correctIndex": 3,
      "hint": "Example: `const total = cart.reduce(...)` — no extra useState needed!"
    }
  ],
  "m3-t2": [
    {
      "id": "m3-t2-q1",
      "prompt": "Why shouldn't you mirror a prop into `useState(props.value)` unnecessarily?",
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
      "id": "m3-t2-q2",
      "prompt": "Can a single React component call `useState` multiple times?",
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
      "id": "m3-t2-q3",
      "prompt": "When should you Lift State Up?",
      "options": [
        "When state is only used by one button",
        "To avoid using props",
        "When two sibling components need to share or sync the same state",
        "To disable re-renders"
      ],
      "correctIndex": 2,
      "hint": "Move useState to the closest common parent."
    }
  ],
  "m3-t3": [
    {
      "id": "m3-t3-q1",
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
      "id": "m3-t3-q2",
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
      "id": "m3-t3-q3",
      "prompt": "What is Stale State inside a `setTimeout` closure?",
      "options": [
        "State expired after 24 hours",
        "The callback captured an older render's state value instead of the latest",
        "Browser cache is full",
        "useState returned null"
      ],
      "correctIndex": 1,
      "hint": "Use functional updates `prev => ...` to read fresh state inside timers."
    }
  ],
  "m3-t4": [
    {
      "id": "m3-t4-q1",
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
      "id": "m3-t4-q2",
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
      "id": "m3-t4-q3",
      "prompt": "When does `console.log(count)` right after `setCount(count + 1)` show the new value?",
      "options": [
        "It immediately logs the new value",
        "It still logs the OLD value because state updates apply on the next render",
        "It logs undefined",
        "It throws an error"
      ],
      "correctIndex": 1,
      "hint": "State updates are scheduled for the next render snapshot."
    }
  ],
  "m3-t5": [
    {
      "id": "m3-t5-q1",
      "prompt": "Why use `setCount(prev => prev + 1)` instead of `setCount(count + 1)`?",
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
      "id": "m3-t5-q2",
      "prompt": "When does `console.log(count)` right after `setCount(count + 1)` show the new value?",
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
      "id": "m3-t5-q3",
      "prompt": "Does calling `setCount(5)` when `count` is already `5` trigger a re-render?",
      "options": [
        "Yes, always",
        "It throws an error",
        "No, React bails out using Object.is() comparison",
        "It resets to 0"
      ],
      "correctIndex": 2,
      "hint": "Identical values skip unnecessary re-renders."
    }
  ],
  "m3-t6": [
    {
      "id": "m3-t6-q1",
      "prompt": "What is Lazy Initial State in `useState(() => compute())`?",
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
      "id": "m3-t6-q2",
      "prompt": "How do you reset a state object back to its initial default?",
      "options": [
        "Call `delete form`",
        "Reload window.location",
        "Keep `const INITIAL = {...}` outside and call `setForm(INITIAL)`",
        "Call `useState(null)`"
      ],
      "correctIndex": 2,
      "hint": "Reusing an initial constant keeps resets clean."
    },
    {
      "id": "m3-t6-q3",
      "prompt": "How does a component keep track of values that can change?",
      "options": [
        "It forces the entire browser document to reload whenever a value changes. (not the rule about Sometimes calculating the initial state…)",
        "Sometimes calculating the initial state takes time or requires unnecessary work",
        "It should be performed by directly changing the DOM during every render. (not the rule about Sometimes calculating the initial state…)",
        "It is stored in a CSS selector and cannot be read by the component. (not the rule about Sometimes calculating the initial state…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t7": [
    {
      "id": "m3-t7-q1",
      "prompt": "How do you immutably update `city` inside `user` state object?",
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
      "id": "m3-t7-q2",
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
      "id": "m3-t7-q3",
      "prompt": "How does a component keep track of values that can change?",
      "options": [
        "You can store related data together in an object",
        "It should be performed by directly changing the DOM during every render. (not the rule about You can store related data together in an…)",
        "It is stored in a CSS selector and cannot be read by the component. (not the rule about You can store related data together in an…)",
        "It forces the entire browser document to reload whenever a value changes. (not the rule about You can store related data together in an…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t8": [
    {
      "id": "m3-t8-q1",
      "prompt": "How do you remove an item with `id === 3` from an array state?",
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
      "id": "m3-t8-q2",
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
      "id": "m3-t8-q3",
      "prompt": "How does a component keep track of values that can change?",
      "options": [
        "It should be performed by directly changing the DOM during every render. (not the rule about Arrays in state are useful for lists such…)",
        "It is stored in a CSS selector and cannot be read by the component. (not the rule about Arrays in state are useful for lists such…)",
        "It forces the entire browser document to reload whenever a value changes. (not the rule about Arrays in state are useful for lists such…)",
        "Arrays in state are useful for lists such as tasks, products, students, and notifications"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t9": [
    {
      "id": "m3-t9-q1",
      "prompt": "How do you update a nested object `user.address.pin` immutably?",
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
      "id": "m3-t9-q2",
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
      "id": "m3-t9-q3",
      "prompt": "What happens if you mutate state directly (`items.push('x'); setItems(items)`)?",
      "options": [
        "React re-renders twice",
        "React sees the same array reference and skips re-rendering",
        "The array duplicates",
        "Vite crashes"
      ],
      "correctIndex": 1,
      "hint": "Always create a new array/object reference: `[...items, 'x']`."
    }
  ],
  "m3-t10": [
    {
      "id": "m3-t10-q1",
      "prompt": "What is Automatic Batching in React 18+?",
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
      "id": "m3-t10-q2",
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
      "id": "m3-t10-q3",
      "prompt": "Does changing a normal local variable `let x = 0; x++` update the React screen?",
      "options": [
        "No, React only re-renders when a state setter is called",
        "Yes, automatically",
        "Only in Vite",
        "Only inside Fragments"
      ],
      "correctIndex": 0,
      "hint": "Use useState for values that affect the rendered UI."
    }
  ],
  "m3-t11": [
    {
      "id": "m3-t11-q1",
      "prompt": "If `count` is 0 and one click runs `setCount(count + 1); setCount(count + 1);`, what is the final value?",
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
      "id": "m3-t11-q2",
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
      "id": "m3-t11-q3",
      "prompt": "If `count` is 0 and one click runs `setCount(c => c + 1); setCount(c => c + 1);`, what is the final value?",
      "options": [
        "1",
        "0",
        "3",
        "2"
      ],
      "correctIndex": 3,
      "hint": "Functional updates chain cleanly: 0 -> 1 -> 2."
    }
  ],
  "m3-t12": [
    {
      "id": "m3-t12-q1",
      "prompt": "What is Derived State?",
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
      "id": "m3-t12-q2",
      "prompt": "Which is better: storing `fullName` in state or computing `firstName + ' ' + lastName`?",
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
      "id": "m3-t12-q3",
      "prompt": "How does a component keep track of values that can change?",
      "options": [
        "It should be performed by directly changing the DOM during every render. (not the rule about Derived state is a value you calculate…)",
        "It is stored in a CSS selector and cannot be read by the component. (not the rule about Derived state is a value you calculate…)",
        "It forces the entire browser document to reload whenever a value changes. (not the rule about Derived state is a value you calculate…)",
        "Derived state is a value you calculate from props or existing state"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t13": [
    {
      "id": "m3-t13-q1",
      "prompt": "When should you Lift State Up?",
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
      "id": "m3-t13-q2",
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
      "id": "m3-t13-q3",
      "prompt": "What is Automatic Batching in React 18+?",
      "options": [
        "Saving state to localStorage",
        "Grouping multiple state updates into a single re-render for performance",
        "Running useState in a loop",
        "Deleting old state"
      ],
      "correctIndex": 1,
      "hint": "React batches multiple setters called together."
    }
  ],
  "m3-t14": [
    {
      "id": "m3-t14-q1",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Counter App Count: {count} Doubled:…)",
        "Counter App Count: {count} Doubled: {doubledCount} Increase Decrease Reset 1",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Counter App Count: {count} Doubled:…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Counter App Count: {count} Doubled:…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m3-t14-q2",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "Functional updates to increment safely",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Functional updates to increment safely)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Functional updates to increment safely)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Functional updates to increment safely)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m3-t14-q3",
      "prompt": "Which explanation matches the example shown in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Derived state to calculate doubledCount)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Derived state to calculate doubledCount)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Derived state to calculate doubledCount)",
        "Derived state to calculate doubledCount"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m3-t15": [
    {
      "id": "m3-t15-q1",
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
      "id": "m3-t15-q2",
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
      "id": "m3-t15-q3",
      "prompt": "Does calling `setCount(5)` when `count` is already `5` trigger a re-render?",
      "options": [
        "Yes, always",
        "It throws an error",
        "It resets to 0",
        "No, React bails out using Object.is() comparison"
      ],
      "correctIndex": 3,
      "hint": "Identical values skip unnecessary re-renders."
    }
  ],
  "m4-t1": [
    {
      "id": "m4-t1-q1",
      "prompt": "How are event names written in React JSX?",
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
      "id": "m4-t1-q2",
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
      "id": "m4-t1-q3",
      "prompt": "How do you prevent double form submissions while a request is loading?",
      "options": [
        "Call e.stopPropagation()",
        "Disable the submit button (`disabled={isSubmitting}`)",
        "Remove onSubmit",
        "Hide the form with CSS"
      ],
      "correctIndex": 1,
      "hint": "Disable button during pending async work."
    }
  ],
  "m4-t2": [
    {
      "id": "m4-t2-q1",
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
      "id": "m4-t2-q2",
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
      "id": "m4-t2-q3",
      "prompt": "What does `e.type` tell you on a SyntheticEvent?",
      "options": [
        "The input type ('text')",
        "The user's browser",
        "The component name",
        "The event type string (e.g., 'click', 'change', 'submit')"
      ],
      "correctIndex": 3,
      "hint": "e.type returns the name of the triggered event."
    }
  ],
  "m4-t3": [
    {
      "id": "m4-t3-q1",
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
      "id": "m4-t3-q2",
      "prompt": "What does `e.target.value` return inside an `<input onChange={...} />`?",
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
      "id": "m4-t3-q3",
      "prompt": "What is the difference between `e.target` and `e.currentTarget`?",
      "options": [
        "They are always different DOMs",
        "e.target is always window",
        "e.target is the clicked element; e.currentTarget is the element with the handler attached",
        "e.currentTarget is deprecated"
      ],
      "correctIndex": 2,
      "hint": "Useful when handling clicks on parent containers."
    }
  ],
  "m4-t4": [
    {
      "id": "m4-t4-q1",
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
      "id": "m4-t4-q2",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about CODE alert(\"Hello, \" + name); OUTPUT First…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about CODE alert(\"Hello, \" + name); OUTPUT First…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about CODE alert(\"Hello, \" + name); OUTPUT First…)",
        "CODE alert(\"Hello, \" + name); OUTPUT First button shows Hello, Amit"
      ],
      "correctIndex": 3,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    },
    {
      "id": "m4-t4-q3",
      "prompt": "What should a developer expect when applying the demonstrated rule?",
      "options": [
        "The browser must reload the entire document whenever this value changes. (not the rule about Passing your own argument and the event…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Passing your own argument and the event…)",
        "Passing your own argument and the event together: CODE",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Passing your own argument and the event…)"
      ],
      "correctIndex": 2,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m4-t5": [
    {
      "id": "m4-t5-q1",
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
      "id": "m4-t5-q2",
      "prompt": "What does `e.stopPropagation()` do?",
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
      "id": "m4-t5-q3",
      "prompt": "In React, does returning `false` from an event handler stop default behavior?",
      "options": [
        "Yes, just like old HTML",
        "Yes, in Vite only",
        "No — you must explicitly call `e.preventDefault()`",
        "It crashes React"
      ],
      "correctIndex": 2,
      "hint": "Always call e.preventDefault() explicitly."
    }
  ],
  "m4-t6": [
    {
      "id": "m4-t6-q1",
      "prompt": "How do you listen to an event during the Capturing phase in React?",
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
      "id": "m4-t6-q2",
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
      "id": "m4-t6-q3",
      "prompt": "Which event is best for submitting a form (handles both button click and Enter key)?",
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
  "m4-t7": [
    {
      "id": "m4-t7-q1",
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
      "id": "m4-t7-q2",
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
      "id": "m4-t7-q3",
      "prompt": "What is Event Bubbling?",
      "options": [
        "Events fire from window down to target",
        "An event fires on the innermost target first, then propagates up through parents",
        "Events fire randomly",
        "Events never reach parents"
      ],
      "correctIndex": 1,
      "hint": "Most React events bubble upward."
    }
  ],
  "m5-t1": [
    {
      "id": "m5-t1-q1",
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
      "id": "m5-t1-q2",
      "prompt": "Can you use `if / else` statements BEFORE the `return` statement of a component?",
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
      "id": "m5-t1-q3",
      "prompt": "If you want to hide a component visually while KEEPING its internal state, what should you use?",
      "options": [
        "Return null",
        "CSS visibility/display toggle instead of unmounting",
        "Delete state",
        "Change key"
      ],
      "correctIndex": 1,
      "hint": "Unmounting destroys state; CSS hiding preserves it."
    }
  ],
  "m5-t2": [
    {
      "id": "m5-t2-q1",
      "prompt": "Which operator is cleanest for choosing between two inline UI branches?",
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
      "id": "m5-t2-q2",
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
      "id": "m5-t2-q3",
      "prompt": "Can you use `if / else` statements BEFORE the `return` statement of a component?",
      "options": [
        "Yes, standard JS if/else works freely outside JSX",
        "No, if/else is banned in React",
        "Only inside useEffect",
        "Only with Fragments"
      ],
      "correctIndex": 0,
      "hint": "You just cannot place raw `if` directly inside JSX {}."
    }
  ],
  "m5-t3": [
    {
      "id": "m5-t3-q1",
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
      "id": "m5-t3-q2",
      "prompt": "If you want to hide a component visually while KEEPING its internal state, what should you use?",
      "options": [
        "Return null",
        "Delete state",
        "CSS visibility/display toggle instead of unmounting",
        "Change key"
      ],
      "correctIndex": 2,
      "hint": "Unmounting destroys state; CSS hiding preserves it."
    },
    {
      "id": "m5-t3-q3",
      "prompt": "Which statement best explains the behavior described in the lesson?",
      "options": [
        "Use && when you want to show something only if a condition is true, and show nothing otherwise",
        "The behavior is controlled only by CSS and does not involve application logic. (not the rule about Use && when you want to show something…)",
        "The browser must reload the entire document whenever this value changes. (not the rule about Use && when you want to show something…)",
        "The result is stored only on the server and cannot be used by the interface. (not the rule about Use && when you want to show something…)"
      ],
      "correctIndex": 0,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m5-t4": [
    {
      "id": "m5-t4-q1",
      "prompt": "Can you assign JSX to a variable using `if / else` and render `{content}`?",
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
      "id": "m5-t4-q2",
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
      "id": "m5-t4-q3",
      "prompt": "What happens if you put a Hook (`useState`) AFTER an early `if (loading) return ...`?",
      "options": [
        "Works fine",
        "Runs faster",
        "Violates Rules of Hooks and causes a React error!",
        "Skips state"
      ],
      "correctIndex": 2,
      "hint": "Always declare all Hooks at the very top BEFORE any early return!"
    }
  ],
  "m5-t5": [
    {
      "id": "m5-t5-q1",
      "prompt": "If a component returns `null`, do its parent's hooks still work normally?",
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
      "id": "m5-t5-q2",
      "prompt": "What does React render for `{false}`, `{null}`, and `{undefined}`?",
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
      "id": "m5-t5-q3",
      "prompt": "What does returning `null` from a React component do?",
      "options": [
        "Renders nothing to the DOM cleanly",
        "Throws a runtime error",
        "Prints the text 'null'",
        "Crashes the parent"
      ],
      "correctIndex": 0,
      "hint": "Returning null is the official way to hide a component."
    }
  ],
  "m5-t6": [
    {
      "id": "m5-t6-q1",
      "prompt": "What is Conditional Rendering in React?",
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
      "id": "m5-t6-q2",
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
      "id": "m5-t6-q3",
      "prompt": "What does `{isOpen && <Modal />}` do when `isOpen` switches from `true` to `false`?",
      "options": [
        "Only sets CSS display:none",
        "Unmounts <Modal /> and resets its internal state",
        "Keeps Modal state alive forever",
        "Logs a warning"
      ],
      "correctIndex": 1,
      "hint": "Conditional removal unmounts the component completely."
    }
  ],
  "m5-t7": [
    {
      "id": "m5-t7-q1",
      "prompt": "What are the 3 essential UI states for any async data screen?",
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
      "id": "m5-t7-q2",
      "prompt": "When is the Early Return pattern best?",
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
      "id": "m5-t7-q3",
      "prompt": "What happens if you put a Hook (`useState`) AFTER an early `if (loading) return ...`?",
      "options": [
        "Works fine",
        "Violates Rules of Hooks and causes a React error!",
        "Runs faster",
        "Skips state"
      ],
      "correctIndex": 1,
      "hint": "Always declare all Hooks at the very top BEFORE any early return!"
    }
  ],
  "m6-t1": [
    {
      "id": "m6-t1-q1",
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
      "id": "m6-t1-q2",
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
      "id": "m6-t1-q3",
      "prompt": "Why does `items.map(x => { <li key={x.id}>{x.name}</li> })` render nothing?",
      "options": [
        "key is invalid on li",
        "map() is broken",
        "Strings can't be rendered",
        "Curly braces {} require an explicit `return` statement (or use parentheses `()`)"
      ],
      "correctIndex": 3,
      "hint": "Arrow functions with `{}` need `return`."
    }
  ],
  "m6-t2": [
    {
      "id": "m6-t2-q1",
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
      "id": "m6-t2-q2",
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
      "id": "m6-t2-q3",
      "prompt": "Why does React require a unique `key` prop on list items?",
      "options": [
        "To style CSS rows",
        "To sort items automatically",
        "To encrypt IDs",
        "So React can identify which items changed, were added, or removed cleanly"
      ],
      "correctIndex": 3,
      "hint": "Keys act as permanent name-tags during reconciliation."
    }
  ],
  "m6-t3": [
    {
      "id": "m6-t3-q1",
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
      "id": "m6-t3-q2",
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
      "id": "m6-t3-q3",
      "prompt": "Why is `key={Math.random()}` inside JSX a major bug?",
      "options": [
        "Math.random() returns strings",
        "React only accepts integers",
        "It freezes the browser",
        "Every render creates a brand new key, unmounting and destroying state every time"
      ],
      "correctIndex": 3,
      "hint": "Keys must remain stable across renders."
    }
  ],
  "m6-t4": [
    {
      "id": "m6-t4-q1",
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
      "id": "m6-t4-q2",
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
      "id": "m6-t4-q3",
      "prompt": "What happens when you call `items.sort()` directly on a React state array?",
      "options": [
        "It mutates the original state array in place!",
        "It returns a safe new copy",
        "It sorts numbers accurately",
        "It triggers two renders"
      ],
      "correctIndex": 0,
      "hint": "Always copy first: `[...items].sort(...)` or `items.toSorted(...)`."
    }
  ],
  "m6-t5": [
    {
      "id": "m6-t5-q1",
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
      "id": "m6-t5-q2",
      "prompt": "What does `[1, 10, 9].sort()` return in JavaScript without a comparator?",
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
      "id": "m6-t5-q3",
      "prompt": "What happens when you call `items.sort()` directly on a React state array?",
      "options": [
        "It mutates the original state array in place!",
        "It returns a safe new copy",
        "It sorts numbers accurately",
        "It triggers two renders"
      ],
      "correctIndex": 0,
      "hint": "Always copy first: `[...items].sort(...)` or `items.toSorted(...)`."
    }
  ],
  "m6-t6": [
    {
      "id": "m6-t6-q1",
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
      "id": "m6-t6-q2",
      "prompt": "How do you put a `key` on a Fragment when a list item returns two sibling elements?",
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
      "id": "m6-t6-q3",
      "prompt": "Where must the `key` prop be placed when rendering a list of `<UserRow />` components?",
      "options": [
        "On the `<div>` inside UserRow.jsx",
        "On the parent `<ul>`",
        "On both",
        "Directly on `<UserRow key={user.id} />` inside `.map()`"
      ],
      "correctIndex": 3,
      "hint": "Keys belong on the outermost element returned by `.map()`."
    }
  ],
  "m6-t7": [
    {
      "id": "m6-t7-q1",
      "prompt": "After filtering a list, should you switch from `key={item.id}` to `key={index}`?",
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
      "id": "m6-t7-q2",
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
      "id": "m6-t7-q3",
      "prompt": "Can a child component read `props.key` inside its function body?",
      "options": [
        "No — `props.key` is always `undefined`; pass `id={item.id}` separately if needed",
        "Yes, it returns the key string",
        "Only in React 19",
        "Only in class components"
      ],
      "correctIndex": 0,
      "hint": "React reserves `key` for itself and does not forward it in props."
    }
  ],
  "m6-t8": [
    {
      "id": "m6-t8-q1",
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
      "id": "m6-t8-q2",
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
      "id": "m6-t8-q3",
      "prompt": "Why is `key={Math.random()}` inside JSX a major bug?",
      "options": [
        "Math.random() returns strings",
        "Every render creates a brand new key, unmounting and destroying state every time",
        "React only accepts integers",
        "It freezes the browser"
      ],
      "correctIndex": 1,
      "hint": "Keys must remain stable across renders."
    }
  ],
  "m7-t1": [
    {
      "id": "m7-t1-q1",
      "prompt": "What defines a Controlled Component in React forms?",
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
      "id": "m7-t1-q2",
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
      "id": "m7-t1-q3",
      "prompt": "How do you control a `<select>` dropdown in React?",
      "options": [
        "Pass `value={selected}` and `onChange={e => setSelected(e.target.value)}` on `<select>`",
        "Put `selected` on `<option>` manually",
        "Use `checked` on `<select>`",
        "Select cannot be controlled"
      ],
      "correctIndex": 0,
      "hint": "React uses `value` on the `<select>` tag itself."
    }
  ],
  "m7-t2": [
    {
      "id": "m7-t2-q1",
      "prompt": "In React, how does `<textarea>` differ from plain HTML?",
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
      "id": "m7-t2-q2",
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
      "id": "m7-t2-q3",
      "prompt": "How do you control a `<select>` dropdown in React?",
      "options": [
        "Put `selected` on `<option>` manually",
        "Pass `value={selected}` and `onChange={e => setSelected(e.target.value)}` on `<select>`",
        "Use `checked` on `<select>`",
        "Select cannot be controlled"
      ],
      "correctIndex": 1,
      "hint": "React uses `value` on the `<select>` tag itself."
    }
  ],
  "m7-t3": [
    {
      "id": "m7-t3-q1",
      "prompt": "How do you read the checked state of a `<input type='checkbox' />`?",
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
      "id": "m7-t3-q2",
      "prompt": "How do you manage a multi-checkbox array (e.g., skills) in state?",
      "options": [
        "Store as a single boolean",
        "Use radio buttons",
        "Add value if checked, filter it out if unchecked",
        "Mutate array with push()"
      ],
      "correctIndex": 2,
      "hint": "Toggle membership immutably with spread and filter."
    },
    {
      "id": "m7-t3-q3",
      "prompt": "How do you control a group of `<input type='radio' />` buttons?",
      "options": [
        "Use `value` only without `checked`",
        "Give them the same `name`, and set `checked={plan === 'pro'}`",
        "Wrap in `<radio-group>`",
        "Use `id` as state"
      ],
      "correctIndex": 1,
      "hint": "Compare state against each radio's value in `checked`."
    }
  ],
  "m7-t4": [
    {
      "id": "m7-t4-q1",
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
      "id": "m7-t4-q2",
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
      "id": "m7-t4-q3",
      "prompt": "What does `{...register('email')}` do in React Hook Form?",
      "options": [
        "Sends email to backend",
        "Creates a new useState",
        "Connects the input's name, ref, onChange, and onBlur to React Hook Form",
        "Styles the input"
      ],
      "correctIndex": 2,
      "hint": "Spreads the necessary input props automatically."
    }
  ],
  "m7-t5": [
    {
      "id": "m7-t5-q1",
      "prompt": "What does `e.preventDefault()` do inside `handleSubmit(e)`?",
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
      "id": "m7-t5-q2",
      "prompt": "How do you reset a React Hook Form after successful submit?",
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
      "id": "m7-t5-q3",
      "prompt": "How do you validate that `password` and `confirmPassword` match in Zod?",
      "options": [
        "Use z.match()",
        "Use z.equals()",
        "Zod cannot compare two fields",
        "Use `.refine(data => data.password === data.confirmPassword, { path: ['confirmPassword'] })`"
      ],
      "correctIndex": 3,
      "hint": ".refine() supports cross-field validation cleanly."
    }
  ],
  "m7-t6": [
    {
      "id": "m7-t6-q1",
      "prompt": "How do you validate that `password` and `confirmPassword` match in Zod?",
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
      "id": "m7-t6-q2",
      "prompt": "What happens if you pass `value={name}` to an input WITHOUT an `onChange` handler?",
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
      "id": "m7-t6-q3",
      "prompt": "Why is React Hook Form popular for large production forms?",
      "options": [
        "It replaces React completely",
        "It minimizes re-renders using uncontrolled refs under the hood while giving clean validation",
        "It only works with class components",
        "It requires Redux"
      ],
      "correctIndex": 1,
      "hint": "Great performance and tiny boilerplate."
    }
  ],
  "m7-t7": [
    {
      "id": "m7-t7-q1",
      "prompt": "How do you check an uploaded file's size is under 2 MB?",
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
      "id": "m7-t7-q2",
      "prompt": "How do you create a temporary browser preview URL for an uploaded image file?",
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
      "id": "m7-t7-q3",
      "prompt": "How do you access an uploaded file from `<input type='file' onChange={...} />`?",
      "options": [
        "e.target.value",
        "e.target.file",
        "e.data.file",
        "e.target.files[0]"
      ],
      "correctIndex": 3,
      "hint": "File inputs are always uncontrolled; read `e.target.files[0]`."
    }
  ],
  "m7-t8": [
    {
      "id": "m7-t8-q1",
      "prompt": "What does `{...register('email')}` do in React Hook Form?",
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
      "id": "m7-t8-q2",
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
      "id": "m7-t8-q3",
      "prompt": "Which hook from `react-hook-form` initializes a form?",
      "options": [
        "useHookForm()",
        "createForm()",
        "useForm()",
        "useFields()"
      ],
      "correctIndex": 2,
      "hint": "Returns register, handleSubmit, formState: { errors }, etc."
    }
  ],
  "m7-t9": [
    {
      "id": "m7-t9-q1",
      "prompt": "What does `schema.safeParse(data)` return in Zod?",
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
      "id": "m7-t9-q2",
      "prompt": "What does `z.coerce.number()` do in a Zod schema?",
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
      "id": "m7-t9-q3",
      "prompt": "Which resolver connects a Zod schema to React Hook Form?",
      "options": [
        "z.connect(useForm)",
        "rhfZod()",
        "schemaResolver()",
        "zodResolver(schema) from @hookform/resolvers/zod"
      ],
      "correctIndex": 3,
      "hint": "Pass `resolver: zodResolver(schema)` into `useForm()`."
    }
  ],
  "m8-t1": [
    {
      "id": "m8-t1-q1",
      "prompt": "Does `useEffect` run on the server during Server-Side Rendering (SSR)?",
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
      "id": "m8-t1-q2",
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
      "id": "m8-t1-q3",
      "prompt": "How do you update the browser tab title whenever `unreadCount` changes?",
      "options": [
        "document.title = unreadCount inside CSS",
        "useEffect(() => { document.title = `(${unreadCount}) Inbox`; }, [unreadCount]);",
        "window.setTitle()",
        "useState(document.title)"
      ],
      "correctIndex": 1,
      "hint": "Syncing with browser APIs like document.title is a classic useEffect use case."
    }
  ],
  "m8-t2": [
    {
      "id": "m8-t2-q1",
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
      "id": "m8-t2-q2",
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
      "id": "m8-t2-q3",
      "prompt": "Which ESLint rule helps catch missing `useEffect` dependencies?",
      "options": [
        "react-hooks/exhaustive-deps",
        "no-unused-vars",
        "react/jsx-key",
        "no-console"
      ],
      "correctIndex": 0,
      "hint": "Never blindly silence exhaustive-deps warnings — fix the underlying logic."
    }
  ],
  "m8-t3": [
    {
      "id": "m8-t3-q1",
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
      "id": "m8-t3-q2",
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
      "id": "m8-t3-q3",
      "prompt": "What happens to an effect's cleanup function when a dependency `[userId]` changes from 1 to 2?",
      "options": [
        "Cleanup for userId=1 runs FIRST, then the new effect for userId=2 runs",
        "Only runs on unmount",
        "Runs after userId=2 finishes",
        "Never runs"
      ],
      "correctIndex": 0,
      "hint": "React always cleans up the previous effect before running the next."
    }
  ],
  "m8-t4": [
    {
      "id": "m8-t4-q1",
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
      "id": "m8-t4-q2",
      "prompt": "What are the 3 phases of a React component lifecycle?",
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
      "id": "m8-t4-q3",
      "prompt": "How do you clean up a `setInterval` created inside `useEffect`?",
      "options": [
        "clearTimeout(id);",
        "id = null;",
        "return () => clearInterval(id);",
        "window.stop();"
      ],
      "correctIndex": 2,
      "hint": "Always clear intervals in the cleanup function."
    }
  ],
  "m8-t5": [
    {
      "id": "m8-t5-q1",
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
      "id": "m8-t5-q2",
      "prompt": "When does `useEffect(() => { ... }, [])` with an empty array run?",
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
      "id": "m8-t5-q3",
      "prompt": "When does `useEffect(() => { ... }, [userId])` run?",
      "options": [
        "On every render",
        "On mount, and whenever `userId` changes",
        "Only on unmount",
        "Only when userId is null"
      ],
      "correctIndex": 1,
      "hint": "React compares each dependency with Object.is()."
    }
  ],
  "m8-t6": [
    {
      "id": "m8-t6-q1",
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
      "id": "m8-t6-q2",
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
      "id": "m8-t6-q3",
      "prompt": "Why does React Strict Mode run `useEffect` twice on mount in development?",
      "options": [
        "It's a Vite bug",
        "It happens in production too",
        "To help you detect missing cleanup functions early",
        "To double API speed"
      ],
      "correctIndex": 2,
      "hint": "Strict Mode only double-invokes in development mode."
    }
  ],
  "m8-t7": [
    {
      "id": "m8-t7-q1",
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
      "id": "m8-t7-q2",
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
      "id": "m8-t7-q3",
      "prompt": "What happens to an effect's cleanup function when a dependency `[userId]` changes from 1 to 2?",
      "options": [
        "Only runs on unmount",
        "Runs after userId=2 finishes",
        "Cleanup for userId=1 runs FIRST, then the new effect for userId=2 runs",
        "Never runs"
      ],
      "correctIndex": 2,
      "hint": "React always cleans up the previous effect before running the next."
    }
  ],
  "m8-t8": [
    {
      "id": "m8-t8-q1",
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
      "id": "m8-t8-q2",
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
      "id": "m8-t8-q3",
      "prompt": "Does `useEffect` run on the server during Server-Side Rendering (SSR)?",
      "options": [
        "Yes, always",
        "Only with empty []",
        "No, effects only run in the browser on the client",
        "Only in Next.js"
      ],
      "correctIndex": 2,
      "hint": "Browser APIs like `window` are safe inside useEffect."
    }
  ],
  "m8-t9": [
    {
      "id": "m8-t9-q1",
      "prompt": "Why are libraries like TanStack Query or SWR recommended over raw `useEffect` for data fetching?",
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
      "id": "m8-t9-q2",
      "prompt": "How do you prevent API race conditions when fetching data inside `useEffect`?",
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
      "id": "m8-t9-q3",
      "prompt": "If an effect depends on a state value `count` and updates it every second, how do you avoid re-creating the interval every second?",
      "options": [
        "Disable ESLint",
        "Use a functional updater `setCount(c => c + 1)` so `count` is not needed in deps",
        "Use a global variable",
        "Remove cleanup"
      ],
      "correctIndex": 1,
      "hint": "Functional updaters remove the dependency on current state."
    }
  ],
  "m8-t10": [
    {
      "id": "m8-t10-q1",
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
      "id": "m8-t10-q2",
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
      "id": "m8-t10-q3",
      "prompt": "When should the side effect run, and what should happen during cleanup?",
      "options": [
        "It forces the entire browser document to reload whenever a value changes. (not the rule about useLayoutEffect is almost the same as…)",
        "useLayoutEffect is almost the same as useEffect",
        "It should be performed by directly changing the DOM during every render. (not the rule about useLayoutEffect is almost the same as…)",
        "It is stored in a CSS selector and cannot be read by the component. (not the rule about useLayoutEffect is almost the same as…)"
      ],
      "correctIndex": 1,
      "hint": "Use the explanation and code example to identify the choice that matches the lesson."
    }
  ],
  "m8-t11": [
    {
      "id": "m8-t11-q1",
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
      "id": "m8-t11-q2",
      "prompt": "Why is returning a cleanup function from `useEffect` important?",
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
      "id": "m8-t11-q3",
      "prompt": "What does `AbortController` do inside a fetch `useEffect` cleanup?",
      "options": [
        "Restarts the server",
        "Cancels the in-flight HTTP request when the component unmounts or deps change",
        "Clears localStorage",
        "Deletes cookies"
      ],
      "correctIndex": 1,
      "hint": "Pass `{ signal: controller.signal }` to fetch() and call `controller.abort()` in cleanup."
    }
  ],
  "m9-t1": [
    {
      "id": "m9-t1-q1",
      "prompt": "What happens to `myRef.current` when a component re-renders due to state change?",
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
      "id": "m9-t1-q2",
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
      "id": "m9-t1-q3",
      "prompt": "What object does `useRef(initialValue)` return?",
      "options": [
        "An array `[ref, setRef]`",
        "A DOM string",
        "A mutable object `{ current: initialValue }` that persists across renders",
        "A state setter"
      ],
      "correctIndex": 2,
      "hint": "Access or update the stored value via `.current`."
    }
  ],
  "m9-t2": [
    {
      "id": "m9-t2-q1",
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
      "id": "m9-t2-q2",
      "prompt": "Should you read or write `ref.current` directly during the render body (outside handlers/effects)?",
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
      "id": "m9-t2-q3",
      "prompt": "What is `inputRef.current` BEFORE the component finishes mounting (during initial render)?",
      "options": [
        "null (its initial value)",
        "The DOM element immediately",
        "undefined",
        "window"
      ],
      "correctIndex": 0,
      "hint": "Always access DOM refs inside event handlers or useEffect, not during render."
    }
  ],
  "m9-t3": [
    {
      "id": "m9-t3-q1",
      "prompt": "How do you attach a ref to an `<input>` element to focus it?",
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
      "id": "m9-t3-q2",
      "prompt": "How do you smoothly scroll to a section using a ref?",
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
      "id": "m9-t3-q3",
      "prompt": "How do you focus the first invalid field when a form fails validation?",
      "options": [
        "Call `window.focus()`",
        "Use `alert()`",
        "Check fields in order and call `emailRef.current?.focus()` on the first invalid one",
        "Set `autoFocus` on all inputs"
      ],
      "correctIndex": 2,
      "hint": "Great accessibility and UX polish!"
    }
  ],
  "m9-t4": [
    {
      "id": "m9-t4-q1",
      "prompt": "What happens to a DOM `ref.current` when that element unmounts?",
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
      "id": "m9-t4-q2",
      "prompt": "Why is `useRef` ideal for storing a `setInterval` timer ID?",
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
      "id": "m9-t4-q3",
      "prompt": "Can `useRef` hold a function, object, or array?",
      "options": [
        "Yes — `.current` can hold any JavaScript value",
        "Only DOM nodes",
        "Only numbers",
        "Only strings"
      ],
      "correctIndex": 0,
      "hint": "useRef is a general-purpose mutable box."
    }
  ],
  "m9-t5": [
    {
      "id": "m9-t5-q1",
      "prompt": "Does changing `ref.current` trigger a React re-render?",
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
      "id": "m9-t5-q2",
      "prompt": "When should you use `useState` instead of `useRef`?",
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
      "id": "m9-t5-q3",
      "prompt": "Should you read or write `ref.current` directly during the render body (outside handlers/effects)?",
      "options": [
        "Yes, always",
        "No — except lazy initialization, reading/writing refs during render breaks component purity",
        "Only for counters",
        "Only in Vite"
      ],
      "correctIndex": 1,
      "hint": "Keep render pure; touch refs in event handlers or effects."
    }
  ],
  "m9-t6": [
    {
      "id": "m9-t6-q1",
      "prompt": "How was a `ref` passed to a custom child component in **React 18**?",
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
      "id": "m9-t6-q2",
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
      "id": "m9-t6-q3",
      "prompt": "What new feature did React 19 add to **ref callbacks** (`ref={(node) => ...}`)?",
      "options": [
        "Ref callbacks trigger re-renders",
        "Ref callbacks replace useState",
        "Ref callbacks can return a cleanup function that runs when the element unmounts",
        "Ref callbacks run on the server"
      ],
      "correctIndex": 2,
      "hint": "Just like useEffect cleanup, ref callbacks can now clean up cleanly."
    }
  ],
  "m9-t7": [
    {
      "id": "m9-t7-q1",
      "prompt": "When using `useImperativeHandle(ref, () => ({ focus, clear }), [])`, what can the parent access?",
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
      "id": "m9-t7-q2",
      "prompt": "What is `useImperativeHandle` used for?",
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
      "id": "m9-t7-q3",
      "prompt": "How do you control a `<video>` element's play/pause in React?",
      "options": [
        "Pass `playing={true}` HTML attribute",
        "Use CSS animation",
        "Reload the video tag",
        "Attach `videoRef` and call `videoRef.current.play()` or `.pause()`"
      ],
      "correctIndex": 3,
      "hint": "Imperative media APIs are a prime use case for useRef."
    }
  ],
  "m9-t8": [
    {
      "id": "m9-t8-q1",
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
      "id": "m9-t8-q2",
      "prompt": "How do you pass a `ref` to a custom child component in **React 19**?",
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
      "id": "m9-t8-q3",
      "prompt": "What new feature did React 19 add to **ref callbacks** (`ref={(node) => ...}`)?",
      "options": [
        "Ref callbacks trigger re-renders",
        "Ref callbacks can return a cleanup function that runs when the element unmounts",
        "Ref callbacks replace useState",
        "Ref callbacks run on the server"
      ],
      "correctIndex": 1,
      "hint": "Just like useEffect cleanup, ref callbacks can now clean up cleanly."
    }
  ]
};
