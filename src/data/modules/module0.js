// Module 0 course content with topic-specific learning guides.
export const module0 = {
  "id": "m0",
  "number": 0,
  "shortTitle": "Getting Started & ES6+",
  "title": "Module 0: Getting Started & ES6+ Prerequisites",
  "level": "Beginner",
  "sourcePdf": "0.pdf",
  "topics": [
    {
      "id": "m0-t1",
      "title": "0.1 Introduction to React",
      "readTime": "5 min read",
      "summary": "What is React? React is a JavaScript library for building user interfaces. React is especially useful for building interactive web applications where the UI changes based on...",
      "analogy": {
        "title": "The Architect Blueprint Analogy (Virtual DOM)",
        "text": "Instead of tearing down and rebuilding an entire house when one sofa moves, React updates a lightweight blueprint (Virtual DOM), compares differences, and updates only that exact piece in the browser DOM."
      },
      "challengeGoal": "Master Introduction to React and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Getting Started & ES6+",
        "fileName": "ProductStats.jsx",
        "demoType": "es6-products",
        "starterCode": "function getProducts() {\nreturn new Promise(resolve => {\nsetTimeout(() => {\n}, 1000);\n});\n}\nasync function loadProducts() {\nconst data = await getProducts();\n} catch (error) {\n}\n}"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "Introduction to React",
          "body": "What is React? React is a JavaScript library for building user interfaces. React is especially useful for building interactive web applications where the UI changes based on data and user actions. Examples: E-Commerce Dashboard Admin Panel • • • • • • • • • • • • • • • • • • • 1 Social Media Job Portal Learning Management System Travel Booking System A React application is generally built using reusable components. Simple Example <h1>Hello React</h1> Here: App ↓ React Component ↓ UI",
          "codeTitle": "IntroductiontoReact.jsx",
          "code": "function App() {\nreturn (\n<div>\n<button>Click Me</button>\n</div>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": {
        "title": "Using || instead of ?? when 0 is valid",
        "brokenCode": "const discount = 0;\nconst finalDiscount = discount || 10; // BUG: returns 10!",
        "fixedCode": "const discount = 0;\nconst finalDiscount = discount ?? 10; // FIX: returns 0"
      },
      "learningGuide": {
        "overview": "What is React? React is a JavaScript library for building user interfaces. React is especially useful for building interactive web applications where the UI changes based on...",
        "whyItMatters": "Understanding Introduction to React helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t2",
      "title": "0.2 Why React?",
      "readTime": "3 min read",
      "summary": "React is popular because it provides a component-based and declarative approach to building UIs. Three important concepts are: Virtual DOM Component-Based Architecture...",
      "analogy": null,
      "challengeGoal": "Master Why React? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Why React?",
          "body": "React is popular because it provides a component-based and declarative approach to building UIs. Three important concepts are: Virtual DOM Component-Based Architecture Declarative UI 2",
          "codeTitle": "WhyReact.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React is popular because it provides a component-based and declarative approach to building UIs. Three important concepts are: Virtual DOM Component-Based Architecture...",
        "whyItMatters": "Understanding Why React? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t3",
      "title": "0.3 Virtual DOM",
      "readTime": "5 min read",
      "summary": "What is DOM? DOM means: Document Object Model When the browser loads HTML, it creates a representation of the document. Example: <h1>Hello</h1> Conceptually: div ├── h1 └──...",
      "analogy": null,
      "challengeGoal": "Master Virtual DOM and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Virtual DOM",
          "body": "What is DOM? DOM means: Document Object Model When the browser loads HTML, it creates a representation of the document. Example: <h1>Hello</h1> Conceptually: div ├── h1 └── button What is Virtual DOM? React maintains an in-memory representation of the UI. When application data changes, React determines which parts of the rendered UI need to change and updates the necessary DOM elements. Conceptually: State/Data Changes ↓ React UI Representation ↓ Compare Changes ↓ Update Required DOM ↓ Browser UI 3 Example If the value changes: React handles the UI update based on the changed data. Important Do not think of Virtual DOM as simply \"React makes the browser DOM faster.\" The important idea is that React manages UI updates through its rendering and reconciliation process, so developers can describe the desired UI instead of manually updating every DOM node.",
          "codeTitle": "VirtualDOM.jsx",
          "code": "<div>\n<button>Login</button>\n</div>\nfunction Counter() {\nreturn <h1>10</h1>;\n}\nfunction Counter() {\nreturn <h1>11</h1>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "What is DOM? DOM means: Document Object Model When the browser loads HTML, it creates a representation of the document. Example: <h1>Hello</h1> Conceptually: div ├── h1 └──...",
        "whyItMatters": "Understanding Virtual DOM helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t4",
      "title": "0.4 Component-Based Architecture",
      "readTime": "3 min read",
      "summary": "React applications are divided into reusable components. Example: App │ ├── Navbar ├── Hero ├── About ├── ProductList │ ├── ProductCard │ ├── ProductCard │ └── ProductCard...",
      "analogy": null,
      "challengeGoal": "Master Component-Based Architecture and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Component-Based Architecture",
          "body": "React applications are divided into reusable components. Example: App │ ├── Navbar ├── Hero ├── About ├── ProductList │ ├── ProductCard │ ├── ProductCard │ └── ProductCard ├── Cart └── Footer Example: 4 <> <Navbar /> <main> <h1>Welcome</h1> <Footer /> Benefits Components provide: Reusability Better organization Easier maintenance Separation of UI responsibilities Easier testing",
          "codeTitle": "ComponentBasedArchitec.jsx",
          "code": "function Navbar() {\nreturn <nav>My Website</nav>;\n}\nfunction Footer() {\nreturn <footer>Copyright 2026</footer>;\n}\nfunction App() {\nreturn (\n</main>\n</>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React applications are divided into reusable components. Example: App │ ├── Navbar ├── Hero ├── About ├── ProductList │ ├── ProductCard │ ├── ProductCard │ └── ProductCard...",
        "whyItMatters": "Understanding Component-Based Architecture helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t5",
      "title": "0.5 Declarative UI",
      "readTime": "3 min read",
      "summary": "React follows a declarative approach. Declarative means: Example: {isLoggedIn ? ( • • • • • 5 <h1>Dashboard</h1> ) : ( <h1>Please Login</h1> )} You describe: If logged in ↓...",
      "analogy": null,
      "challengeGoal": "Master Declarative UI and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Declarative UI",
          "body": "React follows a declarative approach. Declarative means: Example: {isLoggedIn ? ( • • • • • 5 <h1>Dashboard</h1> ) : ( <h1>Please Login</h1> )} You describe: If logged in ↓ Show Dashboard Otherwise ↓ Show Login You do not manually write DOM operations such as: document.getElementById(\"title\").innerText = \"Dashboard\";",
          "codeTitle": "DeclarativeUI.jsx",
          "code": "Describe what the UI should look like, and let React handle the UI updates.\nfunction App() {\nconst isLoggedIn = true;\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React follows a declarative approach. Declarative means: Example: {isLoggedIn ? ( • • • • • 5 <h1>Dashboard</h1> ) : ( <h1>Please Login</h1> )} You describe: If logged in ↓...",
        "whyItMatters": "Understanding Declarative UI helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t6",
      "title": "0.6 Library vs Framework",
      "readTime": "5 min read",
      "summary": "Library A library provides functionality that your application can use. You generally decide how to structure your application and when to use the library. Examples: React...",
      "analogy": null,
      "challengeGoal": "Master Library vs Framework and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Library vs Framework",
          "body": "Library A library provides functionality that your application can use. You generally decide how to structure your application and when to use the library. Examples: React Lodash Axios React primarily focuses on building user interfaces. Framework A framework generally provides a broader application structure and conventions. 6 Examples: Angular Next.js Laravel Django A framework may provide or organize features such as: Routing Data fetching Server-side functionality Application structure Build system Authentication patterns Easy Difference Library → You use it inside your application. Framework → Your application is generally structured around it. React is commonly described as a JavaScript library for building user interfaces.",
          "codeTitle": "LibraryvsFramework.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Library A library provides functionality that your application can use. You generally decide how to structure your application and when to use the library. Examples: React...",
        "whyItMatters": "Understanding Library vs Framework helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t7",
      "title": "0.7 SPA vs MPA",
      "readTime": "3 min read",
      "summary": "SPA SPA means: Single Page Application The application can dynamically update its UI without requesting an entirely new HTML document for every navigation. Example: / ├──...",
      "analogy": null,
      "challengeGoal": "Master SPA vs MPA and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "SPA vs MPA",
          "body": "SPA SPA means: Single Page Application The application can dynamically update its UI without requesting an entirely new HTML document for every navigation. Example: / ├── Home ├── Products ├── About • • • • • • 7 ├── Login └── Dashboard A React application can use client-side routing to provide these different views.",
          "codeTitle": "SPAvsMPA.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "SPA SPA means: Single Page Application The application can dynamically update its UI without requesting an entirely new HTML document for every navigation. Example: / ├──...",
        "whyItMatters": "Understanding SPA vs MPA helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t8",
      "title": "0.8 MPA",
      "readTime": "3 min read",
      "summary": "MPA means: Multi Page Application Different pages are generally delivered as separate document responses. Example: Home ↓ Server Request ↓ New HTML Document Products ↓ Server...",
      "analogy": null,
      "challengeGoal": "Master MPA and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "MPA",
          "body": "MPA means: Multi Page Application Different pages are generally delivered as separate document responses. Example: Home ↓ Server Request ↓ New HTML Document Products ↓ Server Request ↓ New HTML Document",
          "codeTitle": "MPA.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "MPA means: Multi Page Application Different pages are generally delivered as separate document responses. Example: Home ↓ Server Request ↓ New HTML Document Products ↓ Server...",
        "whyItMatters": "Understanding MPA helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t9",
      "title": "0.9 SPA vs MPA",
      "readTime": "3 min read",
      "summary": "Feature SPA MPA Full document navigation Less frequent Common UI updates Dynamic New page/document User experience App-like Traditional Routing Often client-side Often...",
      "analogy": null,
      "challengeGoal": "Master SPA vs MPA and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "SPA vs MPA",
          "body": "Feature SPA MPA Full document navigation Less frequent Common UI updates Dynamic New page/document User experience App-like Traditional Routing Often client-side Often server-side Common examples React apps Traditional server-rendered sites Important SPA does not mean the application has only one screen. An SPA can have: 8 / /products /about /login /dashboard",
          "codeTitle": "SPAvsMPA.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Feature SPA MPA Full document navigation Less frequent Common UI updates Dynamic New page/document User experience App-like Traditional Routing Often client-side Often...",
        "whyItMatters": "Understanding SPA vs MPA helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t10",
      "title": "0.10 Node.js",
      "readTime": "3 min read",
      "summary": "Before working with modern React tooling, you need Node.js. Node.js is a JavaScript runtime that allows JavaScript to run outside the browser. Check your version: node -v...",
      "analogy": null,
      "challengeGoal": "Master Node.js and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-10",
          "heading": "Node.js",
          "body": "Before working with modern React tooling, you need Node.js. Node.js is a JavaScript runtime that allows JavaScript to run outside the browser. Check your version: node -v Example: v22.x.x The exact version may differ.",
          "codeTitle": "Nodejs.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Before working with modern React tooling, you need Node.js. Node.js is a JavaScript runtime that allows JavaScript to run outside the browser. Check your version: node -v...",
        "whyItMatters": "Understanding Node.js helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t11",
      "title": "0.11 npm",
      "readTime": "3 min read",
      "summary": "Node Package Manager It is used to: Install packages Manage dependencies Run project scripts Manage JavaScript projects Example: Install a package: • • • • 9 Run a script:",
      "analogy": null,
      "challengeGoal": "Master npm and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-11",
          "heading": "npm",
          "body": "Node Package Manager It is used to: Install packages Manage dependencies Run project scripts Manage JavaScript projects Example: Install a package: • • • • 9 Run a script:",
          "codeTitle": "npm.jsx",
          "code": "npm stands for:\nnpm install\nnpm install axios\nnpm run dev"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Node Package Manager It is used to: Install packages Manage dependencies Run project scripts Manage JavaScript projects Example: Install a package: • • • • 9 Run a script:",
        "whyItMatters": "Understanding npm helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t12",
      "title": "0.12 Vite vs Create React App",
      "readTime": "3 min read",
      "summary": "Create React App Create React App was historically a common tool for starting React applications. The traditional command was: For new React projects, modern tooling such as...",
      "analogy": null,
      "challengeGoal": "Master Vite vs Create React App and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-12",
          "heading": "Vite vs Create React App",
          "body": "Create React App Create React App was historically a common tool for starting React applications. The traditional command was: For new React projects, modern tooling such as Vite is generally preferred.",
          "codeTitle": "VitevsCreateReactApp.jsx",
          "code": "npx create-react-app my-app"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Create React App Create React App was historically a common tool for starting React applications. The traditional command was: For new React projects, modern tooling such as...",
        "whyItMatters": "Understanding Vite vs Create React App helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t13",
      "title": "0.13 Vite",
      "readTime": "3 min read",
      "summary": "Vite is a modern frontend build tool that can be used to create React projects. It provides a fast development experience with features such as: Fast startup Development...",
      "analogy": null,
      "challengeGoal": "Master Vite and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-13",
          "heading": "Vite",
          "body": "Vite is a modern frontend build tool that can be used to create React projects. It provides a fast development experience with features such as: Fast startup Development server Hot Module Replacement Production builds Modern JavaScript tooling",
          "codeTitle": "Vite.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Vite is a modern frontend build tool that can be used to create React projects. It provides a fast development experience with features such as: Fast startup Development...",
        "whyItMatters": "Understanding Vite helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t14",
      "title": "0.14 Create a React Project with Vite",
      "readTime": "3 min read",
      "summary": "Run: You can then select: • • • • • 10 Project Name ↓ my-react-app Framework ↓ React Variant ↓ JavaScript Or use the direct command: Then: cd my-react-app Install...",
      "analogy": null,
      "challengeGoal": "Master Create a React Project with Vite and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-14",
          "heading": "Create a React Project with Vite",
          "body": "Run: You can then select: • • • • • 10 Project Name ↓ my-react-app Framework ↓ React Variant ↓ JavaScript Or use the direct command: Then: cd my-react-app Install dependencies: Start the development server: You will get a local address similar to: http://localhost:5173/",
          "codeTitle": "CreateaReactProjectwit.jsx",
          "code": "npm create vite@latest\nnpm create vite@latest my-react-app -- --template react\nnpm install\nnpm run dev"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Run: You can then select: • • • • • 10 Project Name ↓ my-react-app Framework ↓ React Variant ↓ JavaScript Or use the direct command: Then: cd my-react-app Install...",
        "whyItMatters": "Understanding Create a React Project with Vite helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t15",
      "title": "0.15 React Project Folder Structure",
      "readTime": "3 min read",
      "summary": "A typical Vite React project looks like: my-react-app/ │ ├── node_modules/ ├── public/ │ 11 ├── src/ │ ├── assets/ │ ├── App.css │ ├── App.jsx │ ├── index.css │ └── main.jsx...",
      "analogy": null,
      "challengeGoal": "Master React Project Folder Structure and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-15",
          "heading": "React Project Folder Structure",
          "body": "A typical Vite React project looks like: my-react-app/ │ ├── node_modules/ ├── public/ │ 11 ├── src/ │ ├── assets/ │ ├── App.css │ ├── App.jsx │ ├── index.css │ └── main.jsx │ ├── .gitignore ├── index.html ├── package.json ├── package-lock.json └── vite.config.js",
          "codeTitle": "ReactProjectFolderStru.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A typical Vite React project looks like: my-react-app/ │ ├── node_modules/ ├── public/ │ 11 ├── src/ │ ├── assets/ │ ├── App.css │ ├── App.jsx │ ├── index.css │ └── main.jsx...",
        "whyItMatters": "Understanding React Project Folder Structure helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t16",
      "title": "0.16 Important Files",
      "readTime": "3 min read",
      "summary": "src/ Most application code goes inside: src/ Example: src/ ├── components/ ├── pages/ ├── assets/ ├── App.jsx └── main.jsx App.jsx The main application component commonly...",
      "analogy": null,
      "challengeGoal": "Master Important Files and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-16",
          "heading": "Important Files",
          "body": "src/ Most application code goes inside: src/ Example: src/ ├── components/ ├── pages/ ├── assets/ ├── App.jsx └── main.jsx App.jsx The main application component commonly starts here. <h1>Hello React</h1> 12 main.jsx This is commonly the React entry point. createRoot(document.getElementById(\"root\")).render( <StrictMode> <App /> Flow: index.html ↓ main.jsx ↓ App.jsx ↓ Components",
          "codeTitle": "ImportantFiles.jsx",
          "code": "function App() {\nreturn (\n);\n}\nexport default App;\nimport { StrictMode } from \"react\";\nimport { createRoot } from \"react-dom/client\";\nimport App from \"./App.jsx\";\n</StrictMode>\n);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "src/ Most application code goes inside: src/ Example: src/ ├── components/ ├── pages/ ├── assets/ ├── App.jsx └── main.jsx App.jsx The main application component commonly...",
        "whyItMatters": "Understanding Important Files helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t17",
      "title": "0.17 index.html",
      "readTime": "3 min read",
      "summary": "Vite provides an HTML entry point containing the root element. React renders the application inside this element. HTML │ └── #root │ └── React Application",
      "analogy": null,
      "challengeGoal": "Master index.html and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-17",
          "heading": "index.html",
          "body": "Vite provides an HTML entry point containing the root element. React renders the application inside this element. HTML │ └── #root │ └── React Application",
          "codeTitle": "indexhtml.jsx",
          "code": "<div id=\"root\"></div>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Vite provides an HTML entry point containing the root element. React renders the application inside this element. HTML │ └── #root │ └── React Application",
        "whyItMatters": "Understanding index.html helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t18",
      "title": "0.18 package.json",
      "readTime": "3 min read",
      "summary": "package.json contains project information, dependencies, and scripts. 13 Example: { \"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\", \"preview\": \"vite preview\" Dependencies...",
      "analogy": null,
      "challengeGoal": "Master package.json and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-18",
          "heading": "package.json",
          "body": "package.json contains project information, dependencies, and scripts. 13 Example: { \"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\", \"preview\": \"vite preview\" Dependencies can look like: { \"dependencies\": { \"react\": \"...\", \"react-dom\": \"...\"",
          "codeTitle": "packagejson.jsx",
          "code": "}\n}\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "package.json contains project information, dependencies, and scripts. 13 Example: { \"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\", \"preview\": \"vite preview\" Dependencies...",
        "whyItMatters": "Understanding package.json helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t19",
      "title": "0.19 Running the Development Server",
      "readTime": "3 min read",
      "summary": "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser.",
      "analogy": null,
      "challengeGoal": "Master Running the Development Server and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-19",
          "heading": "Running the Development Server",
          "body": "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser.",
          "codeTitle": "RunningtheDevelopmentS.jsx",
          "code": "npm run dev"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Inside the project: Example terminal output: VITE ready Local: http://localhost:5173/ Open the local URL in your browser.",
        "whyItMatters": "Understanding Running the Development Server helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t20",
      "title": "0.20 ES6+ Prerequisites",
      "readTime": "3 min read",
      "summary": "Before learning React, you should understand modern JavaScript. Important concepts: Arrow Functions Destructuring 14 Spread Rest Modules Array Methods Optional Chaining...",
      "analogy": null,
      "challengeGoal": "Master ES6+ Prerequisites and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-20",
          "heading": "ES6+ Prerequisites",
          "body": "Before learning React, you should understand modern JavaScript. Important concepts: Arrow Functions Destructuring 14 Spread Rest Modules Array Methods Optional Chaining Nullish Coalescing Promises async/await",
          "codeTitle": "ES6Prerequisites.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Before learning React, you should understand modern JavaScript. Important concepts: Arrow Functions Destructuring 14 Spread Rest Modules Array Methods Optional Chaining...",
        "whyItMatters": "Understanding ES6+ Prerequisites helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t21",
      "title": "0.21 Arrow Functions",
      "readTime": "3 min read",
      "summary": "Traditional function: return a + b; Arrow function: return a + b; Short form: Example: console.log(square(5)); Output: 25 Arrow functions are heavily used in React. Example:...",
      "analogy": null,
      "challengeGoal": "Master Arrow Functions and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-21",
          "heading": "Arrow Functions",
          "body": "Traditional function: return a + b; Arrow function: return a + b; Short form: Example: console.log(square(5)); Output: 25 Arrow functions are heavily used in React. Example: 15 ));",
          "codeTitle": "ArrowFunctions.jsx",
          "code": "function add(a, b) {\n}\nconst add = (a, b) => {\n};\nconst add = (a, b) => a + b;\nconst square = number => number * number;\nproducts.map(product => (\n<div>{product.name}</div>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Traditional function: return a + b; Arrow function: return a + b; Short form: Example: console.log(square(5)); Output: 25 Arrow functions are heavily used in React. Example:...",
        "whyItMatters": "Understanding Arrow Functions helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t22",
      "title": "0.22 Object Destructuring",
      "readTime": "3 min read",
      "summary": "Example: name: \"Mitul\", age: 25, city: \"Surat\" console.log(name); console.log(age); console.log(city); Output: Mitul 25 Surat React uses destructuring frequently with props....",
      "analogy": null,
      "challengeGoal": "Master Object Destructuring and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-22",
          "heading": "Object Destructuring",
          "body": "Example: name: \"Mitul\", age: 25, city: \"Surat\" console.log(name); console.log(age); console.log(city); Output: Mitul 25 Surat React uses destructuring frequently with props. Example: <h2>{name}</h2> <p>{age}</p> 16",
          "codeTitle": "ObjectDestructuring.jsx",
          "code": "const user = {\n};\nconst { name, age, city } = user;\nfunction UserCard({ name, age }) {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Example: name: \"Mitul\", age: 25, city: \"Surat\" console.log(name); console.log(age); console.log(city); Output: Mitul 25 Surat React uses destructuring frequently with props....",
        "whyItMatters": "Understanding Object Destructuring helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t23",
      "title": "0.23 Array Destructuring",
      "readTime": "3 min read",
      "summary": "console.log(first); console.log(second); console.log(third); Output: Red Blue Green",
      "analogy": null,
      "challengeGoal": "Master Array Destructuring and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-23",
          "heading": "Array Destructuring",
          "body": "console.log(first); console.log(second); console.log(third); Output: Red Blue Green",
          "codeTitle": "ArrayDestructuring.jsx",
          "code": "const colors = [\"Red\", \"Blue\", \"Green\"];\nconst [first, second, third] = colors;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "console.log(first); console.log(second); console.log(third); Output: Red Blue Green",
        "whyItMatters": "Understanding Array Destructuring helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t24",
      "title": "0.24 Spread Operator",
      "readTime": "3 min read",
      "summary": "Spread uses: ... It expands values. Array console.log(newNumbers); Output: [1, 2, 3, 4, 5] Object name: \"Mitul\", 17 age: 25 ...user, age: 26 Result: { name: \"Mitul\", age: 26...",
      "analogy": null,
      "challengeGoal": "Master Spread Operator and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-24",
          "heading": "Spread Operator",
          "body": "Spread uses: ... It expands values. Array console.log(newNumbers); Output: [1, 2, 3, 4, 5] Object name: \"Mitul\", 17 age: 25 ...user, age: 26 Result: { name: \"Mitul\", age: 26 Spread is especially important when working with React state.",
          "codeTitle": "SpreadOperator.jsx",
          "code": "const numbers = [1, 2, 3];\nconst newNumbers = [...numbers, 4, 5];\nconst user = {\n};\nconst updatedUser = {\n};\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Spread uses: ... It expands values. Array console.log(newNumbers); Output: [1, 2, 3, 4, 5] Object name: \"Mitul\", 17 age: 25 ...user, age: 26 Result: { name: \"Mitul\", age: 26...",
        "whyItMatters": "Understanding Spread Operator helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t25",
      "title": "0.25 Rest Parameters",
      "readTime": "3 min read",
      "summary": "Rest parameters collect multiple arguments into an array. return numbers.reduce( 0 console.log(total(10, 20, 30)); Output: 60 Remember Spread → Expand Rest → Collect 18",
      "analogy": null,
      "challengeGoal": "Master Rest Parameters and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-25",
          "heading": "Rest Parameters",
          "body": "Rest parameters collect multiple arguments into an array. return numbers.reduce( 0 console.log(total(10, 20, 30)); Output: 60 Remember Spread → Expand Rest → Collect 18",
          "codeTitle": "RestParameters.jsx",
          "code": "function total(...numbers) {\n(sum, number) => sum + number,\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Rest parameters collect multiple arguments into an array. return numbers.reduce( 0 console.log(total(10, 20, 30)); Output: 60 Remember Spread → Expand Rest → Collect 18",
        "whyItMatters": "Understanding Rest Parameters helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t26",
      "title": "0.26 JavaScript Modules",
      "readTime": "3 min read",
      "summary": "Modules allow code to be divided into multiple files. Example: src/ ├── App.jsx ├── calculator.js └── utils.js",
      "analogy": null,
      "challengeGoal": "Master JavaScript Modules and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-26",
          "heading": "JavaScript Modules",
          "body": "Modules allow code to be divided into multiple files. Example: src/ ├── App.jsx ├── calculator.js └── utils.js",
          "codeTitle": "JavaScriptModules.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Modules allow code to be divided into multiple files. Example: src/ ├── App.jsx ├── calculator.js └── utils.js",
        "whyItMatters": "Understanding JavaScript Modules helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t27",
      "title": "0.27 Named Export",
      "readTime": "3 min read",
      "summary": "calculator.js Import: Use: console.log(add(10, 5)); console.log(subtract(10, 5));",
      "analogy": null,
      "challengeGoal": "Master Named Export and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-27",
          "heading": "Named Export",
          "body": "calculator.js Import: Use: console.log(add(10, 5)); console.log(subtract(10, 5));",
          "codeTitle": "NamedExport.jsx",
          "code": "export const add = (a, b) => a + b;\nexport const subtract = (a, b) => a - b;\nimport { add, subtract } from \"./calculator.js\";"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "calculator.js Import: Use: console.log(add(10, 5)); console.log(subtract(10, 5));",
        "whyItMatters": "Understanding Named Export helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t28",
      "title": "0.28 Default Export",
      "readTime": "3 min read",
      "summary": "greet.js return \"Hello\"; Import: 19 Default imports can use another local name:",
      "analogy": null,
      "challengeGoal": "Master Default Export and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-28",
          "heading": "Default Export",
          "body": "greet.js return \"Hello\"; Import: 19 Default imports can use another local name:",
          "codeTitle": "DefaultExport.jsx",
          "code": "function greet() {\n}\nexport default greet;\nimport greet from \"./greet.js\";\nimport welcome from \"./greet.js\";"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "greet.js return \"Hello\"; Import: 19 Default imports can use another local name:",
        "whyItMatters": "Understanding Default Export helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t29",
      "title": "0.29 Why Modules Matter in React",
      "readTime": "3 min read",
      "summary": "Large React applications contain many components. Example: src/ │ ├── components/ │ ├── Navbar.jsx │ ├── Footer.jsx │ └── ProductCard.jsx │ ├── pages/ │ ├── Home.jsx │ ├──...",
      "analogy": null,
      "challengeGoal": "Master Why Modules Matter in React and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-29",
          "heading": "Why Modules Matter in React",
          "body": "Large React applications contain many components. Example: src/ │ ├── components/ │ ├── Navbar.jsx │ ├── Footer.jsx │ └── ProductCard.jsx │ ├── pages/ │ ├── Home.jsx │ ├── About.jsx │ └── Products.jsx │ └── App.jsx This keeps the application organized.",
          "codeTitle": "WhyModulesMatterinReac.jsx",
          "code": "You can import components:\nimport Navbar from \"./components/Navbar\";\nimport Footer from \"./components/Footer\";"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Large React applications contain many components. Example: src/ │ ├── components/ │ ├── Navbar.jsx │ ├── Footer.jsx │ └── ProductCard.jsx │ ├── pages/ │ ├── Home.jsx │ ├──...",
        "whyItMatters": "Understanding Why Modules Matter in React helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t30",
      "title": "0.30 map()",
      "readTime": "3 min read",
      "summary": "map() creates a new array by transforming each item. 20 console.log(doubled); Output: [2, 4, 6, 8] React Example { id: 1, name: \"Laptop\" }, { id: 2, name: \"Mouse\" }, { id: 3,...",
      "analogy": null,
      "challengeGoal": "Master map() and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-30",
          "heading": "map()",
          "body": "map() creates a new array by transforming each item. 20 console.log(doubled); Output: [2, 4, 6, 8] React Example { id: 1, name: \"Laptop\" }, { id: 2, name: \"Mouse\" }, { id: 3, name: \"Keyboard\" } {product.name} ))}",
          "codeTitle": "map.jsx",
          "code": "const numbers = [1, 2, 3, 4];\nconst doubled = numbers.map(\nnumber => number * 2\n);\nconst products = [\n];\nfunction ProductList() {\nreturn (\n<div>\n{products.map(product => (\n<div key={product.id}>\n</div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "map() creates a new array by transforming each item. 20 console.log(doubled); Output: [2, 4, 6, 8] React Example { id: 1, name: \"Laptop\" }, { id: 2, name: \"Mouse\" }, { id: 3,...",
        "whyItMatters": "Understanding map() helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t31",
      "title": "0.31 filter()",
      "readTime": "3 min read",
      "summary": "filter() creates a new array containing matching elements. console.log(evenNumbers); Output: [2, 4, 6] 21 Product example: { name: \"Laptop\", price: 80000 }, { name: \"Mouse\",...",
      "analogy": null,
      "challengeGoal": "Master filter() and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-31",
          "heading": "filter()",
          "body": "filter() creates a new array containing matching elements. console.log(evenNumbers); Output: [2, 4, 6] 21 Product example: { name: \"Laptop\", price: 80000 }, { name: \"Mouse\", price: 1200 }, { name: \"Monitor\", price: 15000 }",
          "codeTitle": "filter.jsx",
          "code": "const numbers = [1, 2, 3, 4, 5, 6];\nconst evenNumbers = numbers.filter(\nnumber => number % 2 === 0\n);\nconst products = [\n];\nconst expensiveProducts = products.filter(\nproduct => product.price > 5000\n);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "filter() creates a new array containing matching elements. console.log(evenNumbers); Output: [2, 4, 6] 21 Product example: { name: \"Laptop\", price: 80000 }, { name: \"Mouse\",...",
        "whyItMatters": "Understanding filter() helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t32",
      "title": "0.32 reduce()",
      "readTime": "3 min read",
      "summary": "reduce() combines array values into a single result. 0 console.log(total); Output: 600",
      "analogy": null,
      "challengeGoal": "Master reduce() and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-32",
          "heading": "reduce()",
          "body": "reduce() combines array values into a single result. 0 console.log(total); Output: 600",
          "codeTitle": "reduce.jsx",
          "code": "const prices = [100, 200, 300];\nconst total = prices.reduce(\n(sum, price) => sum + price,\n);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "reduce() combines array values into a single result. 0 console.log(total); Output: 600",
        "whyItMatters": "Understanding reduce() helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t33",
      "title": "0.33 map vs filter vs reduce",
      "readTime": "3 min read",
      "summary": "Method Purpose Result map() Transform New array filter() Select New array reduce() Combine Usually one value Easy memory: 22 map → Change filter → Select reduce → Combine",
      "analogy": null,
      "challengeGoal": "Master map vs filter vs reduce and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-33",
          "heading": "map vs filter vs reduce",
          "body": "Method Purpose Result map() Transform New array filter() Select New array reduce() Combine Usually one value Easy memory: 22 map → Change filter → Select reduce → Combine",
          "codeTitle": "mapvsfiltervsreduce.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Method Purpose Result map() Transform New array filter() Select New array reduce() Combine Usually one value Easy memory: 22 map → Change filter → Select reduce → Combine",
        "whyItMatters": "Understanding map vs filter vs reduce helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t34",
      "title": "0.34 Optional Chaining ?.",
      "readTime": "5 min read",
      "summary": "Optional chaining allows you to safely access nested properties when an intermediate value may be null or undefined . Example: name: \"Mitul\", address: { city: \"Surat\"...",
      "analogy": null,
      "challengeGoal": "Master Optional Chaining ?. and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-34",
          "heading": "Optional Chaining ?.",
          "body": "Optional chaining allows you to safely access nested properties when an intermediate value may be null or undefined . Example: name: \"Mitul\", address: { city: \"Surat\" console.log(user.address?.city); Output: Surat Without Optional Chaining Suppose: name: \"Mitul\" This can cause an error: console.log(user.address.city); Because: 23 user.address → undefined Using optional chaining: console.log(user.address?.city); Result: undefined The application does not throw an error because the optional chain safely stops.",
          "codeTitle": "OptionalChaining.jsx",
          "code": "const user = {\n}\n};\nconst user = {\n};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Optional chaining allows you to safely access nested properties when an intermediate value may be null or undefined . Example: name: \"Mitul\", address: { city: \"Surat\"...",
        "whyItMatters": "Understanding Optional Chaining ?. helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t35",
      "title": "0.35 Optional Chaining with Functions",
      "readTime": "3 min read",
      "summary": "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would.",
      "analogy": null,
      "challengeGoal": "Master Optional Chaining with Functions and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-35",
          "heading": "Optional Chaining with Functions",
          "body": "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would.",
          "codeTitle": "OptionalChainingwithFu.jsx",
          "code": "You can also use optional chaining when calling a function that may not exist.\nconst user = {\n};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "name: \"Mitul\" user.login?.(); If login does not exist, JavaScript does not throw the same \"is not a function\" error that a direct call would.",
        "whyItMatters": "Understanding Optional Chaining with Functions helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t36",
      "title": "0.36 Optional Chaining with Arrays",
      "readTime": "3 min read",
      "summary": "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined",
      "analogy": null,
      "challengeGoal": "Master Optional Chaining with Arrays and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-36",
          "heading": "Optional Chaining with Arrays",
          "body": "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined",
          "codeTitle": "OptionalChainingwithAr.jsx",
          "code": "const users = [\n}\n];\nconst users = [];"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "{ name: \"Mitul\" console.log(users[0]?.name); Output: Mitul 24 If there is no first element: console.log(users[0]?.name); Result: undefined",
        "whyItMatters": "Understanding Optional Chaining with Arrays helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t37",
      "title": "0.37 Nullish Coalescing ??",
      "readTime": "5 min read",
      "summary": "The nullish coalescing operator provides a fallback when the left side is: null undefined Example: console.log(name); Output: Guest 38. ?? vs || This is very important. ||...",
      "analogy": null,
      "challengeGoal": "Master Nullish Coalescing ?? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-37",
          "heading": "Nullish Coalescing ??",
          "body": "The nullish coalescing operator provides a fallback when the left side is: null undefined Example: console.log(name); Output: Guest 38. ?? vs || This is very important. || uses the right side when the left side is falsy. Falsy values include: false 0 25 \"\" null undefined NaN Example: console.log(count || 10); Output: 10 But: console.log(count ?? 10); Output: 0 Why? Because 0 is falsy, but it is not nullish. Comparison || → Falsy check ?? → null / undefined check",
          "codeTitle": "NullishCoalescing.jsx",
          "code": "const username = null;\nconst name = username ?? \"Guest\";\nconst count = 0;\nconst count = 0;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "The nullish coalescing operator provides a fallback when the left side is: null undefined Example: console.log(name); Output: Guest 38. ?? vs || This is very important. ||...",
        "whyItMatters": "Understanding Nullish Coalescing ?? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t39",
      "title": "0.39 Optional Chaining + Nullish Coalescing",
      "readTime": "3 min read",
      "summary": "These are frequently used together. profile: { name: \"Mitul\" 26 user.profile?.name ?? \"Guest\"; console.log(username); Output: Mitul If the profile is missing:...",
      "analogy": null,
      "challengeGoal": "Master Optional Chaining + Nullish Coalescing and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-39",
          "heading": "Optional Chaining + Nullish Coalescing",
          "body": "These are frequently used together. profile: { name: \"Mitul\" 26 user.profile?.name ?? \"Guest\"; console.log(username); Output: Mitul If the profile is missing: user.profile?.name ?? \"Guest\"; console.log(username); Output: Guest This pattern is very useful when working with API responses.",
          "codeTitle": "OptionalChainingNullis.jsx",
          "code": "const user = {\n}\n};\nconst username =\nconst user = {};\nconst username ="
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "These are frequently used together. profile: { name: \"Mitul\" 26 user.profile?.name ?? \"Guest\"; console.log(username); Output: Mitul If the profile is missing:...",
        "whyItMatters": "Understanding Optional Chaining + Nullish Coalescing helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t40",
      "title": "0.40 Promises",
      "readTime": "3 min read",
      "summary": "Modern React applications frequently communicate with APIs. API requests are asynchronous. A Promise represents the eventual result of an asynchronous operation. A Promise...",
      "analogy": null,
      "challengeGoal": "Master Promises and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-40",
          "heading": "Promises",
          "body": "Modern React applications frequently communicate with APIs. API requests are asynchronous. A Promise represents the eventual result of an asynchronous operation. A Promise can be in states such as: Pending ↓ Fulfilled or Pending 27 ↓ Rejected",
          "codeTitle": "Promises.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Modern React applications frequently communicate with APIs. API requests are asynchronous. A Promise represents the eventual result of an asynchronous operation. A Promise...",
        "whyItMatters": "Understanding Promises helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t41",
      "title": "0.41 Basic Promise",
      "readTime": "3 min read",
      "summary": "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example:...",
      "analogy": null,
      "challengeGoal": "Master Basic Promise and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-41",
          "heading": "Basic Promise",
          "body": "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example: resolve(\"Data received\"); getData console.log(data); 28 console.log(error); After approximately two seconds: Data received",
          "codeTitle": "BasicPromise.jsx",
          "code": "const promise = new Promise((resolve, reject) => {\nconst success = true;\n} else {\n}\n});\n.then(result => {\n})\n.catch(error => {\n});\nconst getData = new Promise(resolve => {\nsetTimeout(() => {\n}, 2000);\n});\n.then(data => {\n})\n.catch(error => {\n});"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "if (success) { resolve(\"Data loaded\"); reject(\"Something went wrong\"); Consume it with: promise console.log(result); console.log(error); 42. .then() and .catch() Example:...",
        "whyItMatters": "Understanding Basic Promise helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t43",
      "title": "0.43 Why Promises Matter in React",
      "readTime": "3 min read",
      "summary": "React applications frequently request data from: Backend API Database API Authentication API Payment API Third-party API Example: React ↓ API Request ↓ Server ↓ Database ↓...",
      "analogy": null,
      "challengeGoal": "Master Why Promises Matter in React and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-43",
          "heading": "Why Promises Matter in React",
          "body": "React applications frequently request data from: Backend API Database API Authentication API Payment API Third-party API Example: React ↓ API Request ↓ Server ↓ Database ↓ Response ↓ React UI The response does not necessarily arrive immediately. Promises allow JavaScript to handle this asynchronous operation.",
          "codeTitle": "WhyPromisesMatterinRea.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React applications frequently request data from: Backend API Database API Authentication API Payment API Third-party API Example: React ↓ API Request ↓ Server ↓ Database ↓...",
        "whyItMatters": "Understanding Why Promises Matter in React helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t44",
      "title": "0.44 async/await",
      "readTime": "3 min read",
      "summary": "async/await provides another syntax for working with Promises. Example: 29 return Promise.resolve(\"Data received\"); console.log(result); loadData(); Output: Data received",
      "analogy": null,
      "challengeGoal": "Master async/await and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-44",
          "heading": "async/await",
          "body": "async/await provides another syntax for working with Promises. Example: 29 return Promise.resolve(\"Data received\"); console.log(result); loadData(); Output: Data received",
          "codeTitle": "asyncawait.jsx",
          "code": "function getData() {\n}\nasync function loadData() {\nconst result = await getData();\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "async/await provides another syntax for working with Promises. Example: 29 return Promise.resolve(\"Data received\"); console.log(result); loadData(); Output: Data received",
        "whyItMatters": "Understanding async/await helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t45",
      "title": "0.45 async",
      "readTime": "3 min read",
      "summary": "return \"Hello\"; Conceptually: async function ↓ returns Promise You can use: console.log(result);",
      "analogy": null,
      "challengeGoal": "Master async and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-45",
          "heading": "async",
          "body": "return \"Hello\"; Conceptually: async function ↓ returns Promise You can use: console.log(result);",
          "codeTitle": "async.jsx",
          "code": "An async  function always returns a Promise.\nasync function hello() {\n}\nhello().then(result => {\n});"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "return \"Hello\"; Conceptually: async function ↓ returns Promise You can use: console.log(result);",
        "whyItMatters": "Understanding async helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t46",
      "title": "0.46 await",
      "readTime": "3 min read",
      "summary": "await waits for a Promise to settle inside an async function. 30 Example: resolve({ name: \"Mitul\", age: 25 console.log(user); loadUser(); Output after the Promise resolves: {...",
      "analogy": null,
      "challengeGoal": "Master await and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-46",
          "heading": "await",
          "body": "await waits for a Promise to settle inside an async function. 30 Example: resolve({ name: \"Mitul\", age: 25 console.log(user); loadUser(); Output after the Promise resolves: { name: \"Mitul\", age: 25",
          "codeTitle": "await.jsx",
          "code": "function getUser() {\nreturn new Promise(resolve => {\nsetTimeout(() => {\n});\n}, 1000);\n});\n}\nasync function loadUser() {\nconst user = await getUser();\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "await waits for a Promise to settle inside an async function. 30 Example: resolve({ name: \"Mitul\", age: 25 console.log(user); loadUser(); Output after the Promise resolves: {...",
        "whyItMatters": "Understanding await helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t47",
      "title": "0.47 Error Handling with async/await",
      "readTime": "3 min read",
      "summary": "Use try...catch . try { \"https://example.com/api/users\" console.log(data); console.log(\"Error:\", error); 31 Concept: try ↓ API request ↓ Success → continue Error ↓ catch",
      "analogy": null,
      "challengeGoal": "Master Error Handling with async/await and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-47",
          "heading": "Error Handling with async/await",
          "body": "Use try...catch . try { \"https://example.com/api/users\" console.log(data); console.log(\"Error:\", error); 31 Concept: try ↓ API request ↓ Success → continue Error ↓ catch",
          "codeTitle": "ErrorHandlingwithasync.jsx",
          "code": "async function loadData() {\nconst response = await fetch(\n);\nconst data = await response.json();\n} catch (error) {\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Use try...catch . try { \"https://example.com/api/users\" console.log(data); console.log(\"Error:\", error); 31 Concept: try ↓ API request ↓ Success → continue Error ↓ catch",
        "whyItMatters": "Understanding Error Handling with async/await helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t48",
      "title": "0.48 fetch()  + async/await",
      "readTime": "3 min read",
      "summary": "A common API pattern: try { \"https://example.com/api/users\" console.log(users); console.error(error); The flow is: fetch() ↓ Promise<Response> ↓ await ↓ response.json() ↓...",
      "analogy": null,
      "challengeGoal": "Master fetch()  + async/await and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-48",
          "heading": "fetch()  + async/await",
          "body": "A common API pattern: try { \"https://example.com/api/users\" console.log(users); console.error(error); The flow is: fetch() ↓ Promise<Response> ↓ await ↓ response.json() ↓ Promise<Data> ↓ 32 await ↓ JavaScript data",
          "codeTitle": "fetchasyncawait.jsx",
          "code": "async function getUsers() {\nconst response = await fetch(\n);\nconst users = await response.json();\n} catch (error) {\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A common API pattern: try { \"https://example.com/api/users\" console.log(users); console.error(error); The flow is: fetch() ↓ Promise<Response> ↓ await ↓ response.json() ↓...",
        "whyItMatters": "Understanding fetch()  + async/await helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t49",
      "title": "0.49 Promise vs async/await",
      "readTime": "3 min read",
      "summary": "Promise Syntax async/await .then() await .catch() try...catch Chain-based More sequential-looking Useful Useful Both work with Promises async/await is Promise-based Example:...",
      "analogy": null,
      "challengeGoal": "Master Promise vs async/await and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-49",
          "heading": "Promise vs async/await",
          "body": "Promise Syntax async/await .then() await .catch() try...catch Chain-based More sequential-looking Useful Useful Both work with Promises async/await is Promise-based Example: Promise getUser() console.log(user); console.log(error); async/await try { console.log(user); console.log(error);",
          "codeTitle": "Promisevsasyncawait.jsx",
          "code": ".then(user => {\n})\n.catch(error => {\n});\nasync function loadUser() {\nconst user = await getUser();\n} catch (error) {\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Promise Syntax async/await .then() await .catch() try...catch Chain-based More sequential-looking Useful Useful Both work with Promises async/await is Promise-based Example:...",
        "whyItMatters": "Understanding Promise vs async/await helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t50",
      "title": "0.50 React + API Concept",
      "readTime": "3 min read",
      "summary": "A common React application flow will eventually look like: 33 React Component ↓ API Request ↓ Backend ↓ Database ↓ API Response ↓ State Update ↓ React Re-renders ↓ Updated UI...",
      "analogy": null,
      "challengeGoal": "Master React + API Concept and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-50",
          "heading": "React + API Concept",
          "body": "A common React application flow will eventually look like: 33 React Component ↓ API Request ↓ Backend ↓ Database ↓ API Response ↓ State Update ↓ React Re-renders ↓ Updated UI For example: Then React can render: <ProductCard key={product.id} product={product} /> )); This combination is extremely common in full-stack React applications.",
          "codeTitle": "ReactAPIConcept.jsx",
          "code": "const response = await fetch(\"/api/products\");\nconst products = await response.json();\nproducts.map(product => ("
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A common React application flow will eventually look like: 33 React Component ↓ API Request ↓ Backend ↓ Database ↓ API Response ↓ State Update ↓ React Re-renders ↓ Updated UI...",
        "whyItMatters": "Understanding React + API Concept helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t51",
      "title": "0.51 Complete Prerequisite Example",
      "readTime": "3 min read",
      "summary": "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 <h2>{product.name}</h2> <p>₹{product.price}</p> ))} This small example already uses: React...",
      "analogy": null,
      "challengeGoal": "Master Complete Prerequisite Example and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-51",
          "heading": "Complete Prerequisite Example",
          "body": "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 <h2>{product.name}</h2> <p>₹{product.price}</p> ))} This small example already uses: React Component ↓ JavaScript ↓ Array ↓ map() ↓ Arrow Function ↓ JSX",
          "codeTitle": "CompletePrerequisiteEx.jsx",
          "code": "function ProductList() {\nconst products = [\n},\n}\n];\nreturn (\n<div>\n{products.map(product => (\n<div key={product.id}>\n</div>\n</div>\n);\n}\nexport default ProductList;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "{ id: 1, name: \"Laptop\", price: 80000 { id: 2, name: \"Mouse\", 34 price: 1200 <h2>{product.name}</h2> <p>₹{product.price}</p> ))} This small example already uses: React...",
        "whyItMatters": "Understanding Complete Prerequisite Example helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t52",
      "title": "0.52 API Data Example",
      "readTime": "3 min read",
      "summary": "Imagine an API returns: user: { profile: { name: \"Mitul\" You can safely access: 35 response.user?.profile?.name ?? \"Guest\"; console.log(name); Output: Mitul This...",
      "analogy": null,
      "challengeGoal": "Master API Data Example and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-52",
          "heading": "API Data Example",
          "body": "Imagine an API returns: user: { profile: { name: \"Mitul\" You can safely access: 35 response.user?.profile?.name ?? \"Guest\"; console.log(name); Output: Mitul This demonstrates: Optional Chaining + Nullish Coalescing",
          "codeTitle": "APIDataExample.jsx",
          "code": "const response = {\n}\n}\n};\nconst name ="
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Imagine an API returns: user: { profile: { name: \"Mitul\" You can safely access: 35 response.user?.profile?.name ?? \"Guest\"; console.log(name); Output: Mitul This...",
        "whyItMatters": "Understanding API Data Example helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t53",
      "title": "0.53 Important React Prerequisite Cheat Sheet",
      "readTime": "3 min read",
      "summary": "Arrow Function Destructuring Spread ...user Rest 36 Named Export Named Import Default Export Default Import map filter reduce Optional Chaining user?.profile?.name Nullish...",
      "analogy": null,
      "challengeGoal": "Master Important React Prerequisite Cheat Sheet and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-53",
          "heading": "Important React Prerequisite Cheat Sheet",
          "body": "Arrow Function Destructuring Spread ...user Rest 36 Named Export Named Import Default Export Default Import map filter reduce Optional Chaining user?.profile?.name Nullish Coalescing name ?? \"Guest\" 37 Promise promise.then().catch(); async/await try { console.log(error);",
          "codeTitle": "ImportantReactPrerequi.jsx",
          "code": "const add = (a, b) => a + b;\nconst { name } = user;\nconst newUser = {\n};\nfunction test(...values) {}\nexport const add = () => {};\nimport { add } from \"./utils\";\nexport default App;\nimport App from \"./App\";\nitems.map(item => item);\nitems.filter(item => condition);\nitems.reduce((total, item) => total + item, 0);\nasync function load() {\nconst data = await getData();\n} catch (error) {\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Arrow Function Destructuring Spread ...user Rest 36 Named Export Named Import Default Export Default Import map filter reduce Optional Chaining user?.profile?.name Nullish...",
        "whyItMatters": "Understanding Important React Prerequisite Cheat Sheet helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t54",
      "title": "0.54 Practice Tasks",
      "readTime": "5 min read",
      "summary": "Task 1 – React Setup Create a React project using Vite. Project name: react-learning Requirements: React JavaScript Vite Run the development server and display: Welcome to...",
      "analogy": null,
      "challengeGoal": "Master Practice Tasks and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-54",
          "heading": "Practice Tasks",
          "body": "Task 1 – React Setup Create a React project using Vite. Project name: react-learning Requirements: React JavaScript Vite Run the development server and display: Welcome to React Task 2 – Product Data Create: 38 { id: 1, name: \"Laptop\", price: 80000, category: \"Electronics\" { id: 2, name: \"Mouse\", price: 1200, category: \"Accessories\" { id: 3, name: \"Monitor\", price: 15000, category: \"Electronics\" Perform: map() → Get product names. filter() → Get products above ₹5000. reduce() → Calculate total price. Task 3 – Safe User Data Create: profile: { name: \"Mitul\" Use: ?. and: ?? 1. 2. 3. 39 to safely display: User Name: Mitul If the name does not exist, display: User Name: Guest Task 4 – API Promise Practice resolve([ \"Laptop\", \"Mouse\", \"Keyboard\" ]); Use async/await to receive the products. Display them using: map() Task 5 – React Product List Create these components: App │ ├── Navbar ├── ProductList │ └── ProductCard └── Footer 40 Use an array of products. Requirements: Use map() Use arrow functions Use destructuring Use spread where appropriate Use React components Display each...",
          "codeTitle": "PracticeTasks.jsx",
          "code": "const products = [\n},\n},\n}\n];\nconst user = {\n}\n};\nCreate a function that returns a Promise.\nfunction getProducts() {\nreturn new Promise(resolve => {\nsetTimeout(() => {\n}, 2000);\n});\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Task 1 – React Setup Create a React project using Vite. Project name: react-learning Requirements: React JavaScript Vite Run the development server and display: Welcome to...",
        "whyItMatters": "Understanding Practice Tasks helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t55",
      "title": "0.55 Final Mini Project",
      "readTime": "5 min read",
      "summary": "🛍️ React Product Dashboard Create a basic React product dashboard. Requirements Use Vite + React. Create: App │ ├── Navbar ├── ProductList ├── ProductCard └── Footer Product...",
      "analogy": null,
      "challengeGoal": "Master Final Mini Project and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-55",
          "heading": "Final Mini Project",
          "body": "🛍️ React Product Dashboard Create a basic React product dashboard. Requirements Use Vite + React. Create: App │ ├── Navbar ├── ProductList ├── ProductCard └── Footer Product data: { id: 1, name: \"Laptop\", price: 80000, category: \"Electronics\" { id: 2, name: \"Mouse\", price: 1200, category: \"Accessories\" • • • • • • • 41 { id: 3, name: \"Keyboard\", price: 2500, category: \"Accessories\" { id: 4, name: \"Monitor\", price: 15000, category: \"Electronics\" Required JavaScript Concepts Use: map() filter() reduce() destructuring spread arrow functions optional chaining nullish coalescing Required Features 1. Display all products 2. Display product names 3. Display product prices 4. Filter Electronics 5. Calculate total price 6. Handle missing product data safely 7. Create reusable ProductCard component Optional API Simulation Create a fake asynchronous function: resolve(products); 42 Then use: try { console.log(data); console.error(error);",
          "codeTitle": "FinalMiniProject.jsx",
          "code": "const products = [\n},\n},\n},\n}\n];\nfunction getProducts() {\nreturn new Promise(resolve => {\nsetTimeout(() => {\n}, 1000);\n});\n}\nasync function loadProducts() {\nconst data = await getProducts();\n} catch (error) {\n}\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "🛍️ React Product Dashboard Create a basic React product dashboard. Requirements Use Vite + React. Create: App │ ├── Navbar ├── ProductList ├── ProductCard └── Footer Product...",
        "whyItMatters": "Understanding Final Mini Project helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m0-t56",
      "title": "0.56 Final Learning Outcome",
      "readTime": "5 min read",
      "summary": "After completing this module, you should be able to: Explain what React is. Explain why React is used. Understand the Virtual DOM concept. Understand component-based...",
      "analogy": null,
      "challengeGoal": "Master Final Learning Outcome and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-56",
          "heading": "Final Learning Outcome",
          "body": "After completing this module, you should be able to: Explain what React is. Explain why React is used. Understand the Virtual DOM concept. Understand component-based architecture. Understand declarative UI. Explain library vs framework. Explain SPA vs MPA. Install and use Node.js and npm. Explain Vite. Understand why Vite is commonly used for modern React projects. Create a React project. Understand the basic React folder structure. Run a React development server. Use arrow functions. Use destructuring. Use spread and rest. Use JavaScript modules. Use map() , filter() , and reduce() . Use optional chaining ?. . Use nullish coalescing ?? . Understand Promises. Use async/await . Handle asynchronous errors with try...catch . Understand the basic flow of API data in a React application. • • • • • • • • • • • • • • • • • • • • • • • • 43 🚀 React Learning Path After Module 0 MODULE 0 Getting Started ↓ MODULE 1 JSX ↓ MODULE 2 Components ↓ MODULE 3 Props ↓ MODULE 4 State ↓ MODULE 5 Events ↓ MODULE 6 Conditional Rendering ↓ MODULE 7 Lists & Keys ↓ MODULE 8 Forms ↓ MODULE 9 Hooks ↓ MODULE...",
          "codeTitle": "FinalLearningOutcome.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "After completing this module, you should be able to: Explain what React is. Explain why React is used. Understand the Virtual DOM concept. Understand component-based...",
        "whyItMatters": "Understanding Final Learning Outcome helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    }
  ],
  "questions": [
    {
      "id": "m0-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "What does `const count = 0; const res = count ?? 5;` evaluate to?",
      "options": [
        "0",
        "5",
        "undefined",
        "false"
      ],
      "correctIndex": 0,
      "hint": "Nullish coalescing (??) only falls back for null or undefined.",
      "answer": "0 — Unlike ||, ?? treats 0, false, and '' as valid values."
    },
    {
      "id": "m0-q2",
      "type": "Coding Task",
      "difficulty": "Medium",
      "prompt": "How do you sum prices of only inStock products using filter() and reduce()?",
      "hint": "Chain .filter(p => p.inStock).reduce((sum, p) => sum + p.price, 0).",
      "answer": "products.filter(p => p.inStock).reduce((sum, p) => sum + p.price, 0)"
    }
  ],
  "interviewQs": [
    {
      "id": "m0-iq1",
      "q": "Why is Vite preferred over Create React App (CRA)?",
      "a": "Vite uses native ES modules for instant startup and fast HMR, while CRA is deprecated and slow."
    },
    {
      "id": "m0-iq2",
      "q": "Difference between SPA and MPA?",
      "a": "SPA loads one HTML shell and swaps components dynamically without full page reloads; MPA reloads a new HTML page from the server on every navigation."
    }
  ],
  "miniProjects": [
    {
      "id": "m0-proj1",
      "title": "React Product Dashboard",
      "difficulty": "Beginner",
      "description": "Build a product dashboard using Vite, map/filter/reduce, optional chaining, and fetch().",
      "steps": [
        "Create project with npm create vite@latest",
        "Render product cards with map()",
        "Filter in-stock products with filter()",
        "Show total price with reduce() and ?? 0"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "npm create vite@latest",
      "note": "Create modern React app"
    },
    {
      "item": "map() / filter() / reduce()",
      "note": "Immutable array transforms"
    },
    {
      "item": "obj?.prop ?? fallback",
      "note": "Safe optional chaining + nullish coalescing"
    }
  ]
};
