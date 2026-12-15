// Module 3 course content with topic-specific learning guides.
export const module3 = {
  "id": "m3",
  "number": 3,
  "shortTitle": "State & useState",
  "title": "Module 3: State & useState",
  "level": "Intermediate",
  "sourcePdf": "3.pdf",
  "topics": [
    {
      "id": "m3-t1",
      "title": "3.1 What Is State?",
      "readTime": "5 min read",
      "summary": "State is data that a React component remembers and can update over time. State allows a component to change what it displays when a user interacts with it. For example: A...",
      "analogy": {
        "title": "The Deli Counter Analogy",
        "text": "Calling setCount(count + 1) three times reads the same old ticket #4 every time. Calling setCount(prev => prev + 1) asks for the next ticket based on the latest served number: 5, 6, 7."
      },
      "challengeGoal": "Master What Is State? and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: State & useState",
        "fileName": "Counter.jsx",
        "demoType": "counter-functional",
        "starterCode": "import { useState } from \"react\";\nfunction Counter() {\nconst [count, setCount] = useState(0);\nreturn (\n<div>\n<button onClick={() => setCount(count + 1)}>\n</button>\n</div>\n);\n}\nexport default Counter;"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "What Is State?",
          "body": "State is data that a React component remembers and can update over time. State allows a component to change what it displays when a user interacts with it. For example: A counter increases when a button is clicked. A form stores the user's input. A toggle switches between light and dark mode. A shopping cart updates when a product is added. A dropdown opens and closes. Example — Normal Variable vs State <h2>Count: {count}</h2> Increase When the user clicks Increase, React updates the state and renders the component again with the new count. Important Changing an ordinary JavaScript variable does not tell React to render the component again. Updating state using its setter does. • • • • • 1",
          "codeTitle": "WhatIsState.jsx",
          "code": "import { useState } from \"react\";\nfunction Counter() {\nconst [count, setCount] = useState(0);\nreturn (\n<div>\n<button onClick={() => setCount(count + 1)}>\n</button>\n</div>\n);\n}\nexport default Counter;"
        }
      ],
      "commonMistake": {
        "title": "Mutating state array/object directly",
        "brokenCode": "items.push('New');\nsetItems(items); // BUG: same reference, no re-render!",
        "fixedCode": "setItems(prev => [...prev, 'New']); // FIX: new array reference"
      },
      "learningGuide": {
        "overview": "State is data that a React component remembers and can update over time. State allows a component to change what it displays when a user interacts with it. For example: A...",
        "whyItMatters": "Understanding What Is State? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t2",
      "title": "3.2 Props vs State",
      "readTime": "5 min read",
      "summary": "Props and state both hold data, but they serve different purposes. Props State Passed from a parent component Managed by the component that declares it Read-only to the...",
      "analogy": null,
      "challengeGoal": "Master Props vs State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Props vs State",
          "body": "Props and state both hold data, but they serve different purposes. Props State Passed from a parent component Managed by the component that declares it Read-only to the receiving component Updated using a state setter Used to pass data between components Used to remember changing data Parent can pass new prop values State updates can trigger a re-render Example — Props Output: Hello, Mitul! The name value comes from the parent component. Example — State <p>{isVisible ? \"Visible\" : \"Hidden\"}</p> Toggle 2 The component manages isVisible and updates it when the button is clicked. Remember: Props are inputs to a component. State is data a component remembers between renders.",
          "codeTitle": "PropsvsState.jsx",
          "code": "function Welcome({ name }) {\nreturn <h2>Hello, {name}!</h2>;\n}\nfunction App() {\nreturn <Welcome name=\"Mitul\" />;\n}\nexport default App;\nimport { useState } from \"react\";\nfunction Toggle() {\nconst [isVisible, setIsVisible] = useState(true);\nreturn (\n<div>\n<button onClick={() => setIsVisible(!isVisible)}>\n</button>\n</div>\n);\n}\nexport default Toggle;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Props and state both hold data, but they serve different purposes. Props State Passed from a parent component Managed by the component that declares it Read-only to the...",
        "whyItMatters": "Understanding Props vs State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t3",
      "title": "3.3 What Is useState()?",
      "readTime": "5 min read",
      "summary": "Syntax state — the current state value for this render. initialValue — the initial value used when the component is initialized. Example <h2>{name}</h2> Change Name...",
      "analogy": null,
      "challengeGoal": "Master What Is useState()? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "What Is useState()?",
          "body": "Syntax state — the current state value for this render. initialValue — the initial value used when the component is initialized. Example <h2>{name}</h2> Change Name Initially, the displayed name is Mitul . After clicking the button, it becomes Rahul . State Can Store Different Types • • • 3 State can store strings, numbers, booleans, arrays, objects, and other JavaScript values. Rules of Hooks Do not call Hooks inside loops, conditions, or nested functions. Import useState from React when using it.",
          "codeTitle": "WhatIsuseState.jsx",
          "code": "useState()  is a React Hook used to add state to a functional component.\nconst [state, setState] = useState(initialValue);\nsetState  — the function used to request a state update.\nimport { useState } from \"react\";\nfunction App() {\nconst [name, setName] = useState(\"Mitul\");\nreturn (\n<div>\n<button onClick={() => setName(\"Rahul\")}>\n</button>\n</div>\n);\n}\nexport default App;\nconst [name, setName] = useState(\"Mitul\");\nconst [age, setAge] = useState(24);\nconst [isActive, setIsActive] = useState(true);\nconst [items, setItems] = useState([]);\nconst [user, setUser] = useState({});\nCall useState()  at the top level of a function component or a custom Hook."
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Syntax state — the current state value for this render. initialValue — the initial value used when the component is initialized. Example <h2>{name}</h2> Change Name...",
        "whyItMatters": "Understanding What Is useState()? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t4",
      "title": "3.4 Updating State",
      "readTime": "5 min read",
      "summary": "Example — Counter <h2>Count: {count}</h2> Increase Decrease Reset What Happens? React renders the component with count = 0 . The user clicks Increase. setCount(1) requests an...",
      "analogy": null,
      "challengeGoal": "Master Updating State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Updating State",
          "body": "Example — Counter <h2>Count: {count}</h2> Increase Decrease Reset What Happens? React renders the component with count = 0 . The user clicks Increase. setCount(1) requests an update. • • • 1. 2. 3. 4 React renders the component again. The displayed count becomes 1 . Important Calling a setter does not immediately change the state value in the currently executing code. setCount(count + 1); console.log(count); On the first click, the log still shows 0 . The count variable belongs to the current render. React will provide the updated value during a subsequent render.",
          "codeTitle": "UpdatingState.jsx",
          "code": "Use the setter function returned by useState()  to update state.\nimport { useState } from \"react\";\nfunction Counter() {\nconst [count, setCount] = useState(0);\nreturn (\n<div>\n<button onClick={() => setCount(count + 1)}>\n</button>\n<button onClick={() => setCount(count - 1)}>\n</button>\n<button onClick={() => setCount(0)}>\n</button>\n</div>\n);\n}\nexport default Counter;\nconst [count, setCount] = useState(0);\nfunction handleClick() {\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Example — Counter <h2>Count: {count}</h2> Increase Decrease Reset What Happens? React renders the component with count = 0 . The user clicks Increase. setCount(1) requests an...",
        "whyItMatters": "Understanding Updating State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t5",
      "title": "3.5 Functional State Updates — prev => prev + 1",
      "readTime": "5 min read",
      "summary": "Sometimes the next state depends on the previous state. In these situations, use a functional update. Syntax Example <h2>{count}</h2> 4. 5. 5 Here, prev represents the...",
      "analogy": null,
      "challengeGoal": "Master Functional State Updates — prev => prev + 1 and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Functional State Updates — prev => prev + 1",
          "body": "Sometimes the next state depends on the previous state. In these situations, use a functional update. Syntax Example <h2>{count}</h2> 4. 5. 5 Here, prev represents the pending previous state value supplied by React. Why Use Functional Updates? Consider this example: setCount(count + 1); setCount(count + 1); setCount(count + 1); If count is 0 , all three calls use the same render's count value. Each requests that the next value be 1 , so the final count is 1 . Now use functional updates: If the starting count is 0 , React processes the queued updates in order: 0 → 1 → 2 → 3 The final count is 3 . When Should You Use It? Use functional updates when: The new state depends on the previous state. Several updates need to build on each other. You want to avoid using an outdated state value from a render.",
          "codeTitle": "FunctionalStateUpdates.jsx",
          "code": "setState(previousState => newState);\nimport { useState } from \"react\";\nfunction Counter() {\nconst [count, setCount] = useState(0);\nfunction increase() {\nsetCount(prev => prev + 1);\n}\nreturn (\n<div>\n<button onClick={increase}>Increase</button>\n</div>\n);\n}\nexport default Counter;\nfunction handleClick() {\n}\nfunction handleClick() {\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Sometimes the next state depends on the previous state. In these situations, use a functional update. Syntax Example <h2>{count}</h2> 4. 5. 5 Here, prev represents the...",
        "whyItMatters": "Understanding Functional State Updates — prev => prev + 1 helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t6",
      "title": "3.6 Lazy Initial State",
      "readTime": "5 min read",
      "summary": "Sometimes calculating the initial state takes time or requires unnecessary work. • • • 6 React calls this initializer when the component is initialized, rather than on every...",
      "analogy": null,
      "challengeGoal": "Master Lazy Initial State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Lazy Initial State",
          "body": "Sometimes calculating the initial state takes time or requires unnecessary work. • • • 6 React calls this initializer when the component is initialized, rather than on every render. Normal Initial State This is suitable for inexpensive initial values. Lazy Initial State console.log(\"Calculating initial state\"); return 100; <h2>{count}</h2> Increase How It Works Passes the initial value directly. Practical Example — Expensive Calculation 7 console.log(\"Calculating...\"); return 100 * 50; Notice that we pass calculateInitialValue , not calculateInitialValue() . Important: In development Strict Mode, React may call an initializer more than once to help detect accidental side effects. Initializer functions should be pure.",
          "codeTitle": "LazyInitialState.jsx",
          "code": "React supports lazy initialization, where you pass a function to useState() .\nconst [count, setCount] = useState(0);\nimport { useState } from \"react\";\nfunction App() {\nconst [count, setCount] = useState(() => {\n});\nreturn (\n<div>\n<button onClick={() => setCount(prev => prev + 1)}>\n</button>\n</div>\n);\n}\nexport default App;\nuseState(100);\nuseState(() => 100);\nPasses an initializer function that returns the initial value.\nimport { useState } from \"react\";\nfunction calculateInitialValue() {\n}\nfunction App() {\nconst [total, setTotal] = useState(calculateInitialValue);\nreturn <h2>Total: {total}</h2>;\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Sometimes calculating the initial state takes time or requires unnecessary work. • • • 6 React calls this initializer when the component is initialized, rather than on every...",
        "whyItMatters": "Understanding Lazy Initial State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t7",
      "title": "3.7 State with Objects",
      "readTime": "5 min read",
      "summary": "You can store related data together in an object. Example name: \"Mitul\", age: 24, city: \"Ahmedabad\" <h2>{user.name}</h2> <p>Age: {user.age}</p> <p>City: {user.city}</p>...",
      "analogy": null,
      "challengeGoal": "Master State with Objects and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "State with Objects",
          "body": "You can store related data together in an object. Example name: \"Mitul\", age: 24, city: \"Ahmedabad\" <h2>{user.name}</h2> <p>Age: {user.age}</p> <p>City: {user.city}</p> ...prev, city: \"Surat\" > 8 Change City Why Use ...prev ? The spread syntax copies the existing properties into a new object. The new city value then replaces the old one. Without the spread syntax: setUser({ city: \"Surat\" }); The new object would contain only city ; the previous name and age properties would be lost. Updating Multiple Properties ...prev, age: 25, city: \"Surat\" Important React does not automatically merge object state updates. When updating an object, create a new object containing the properties you want to preserve.",
          "codeTitle": "StatewithObjects.jsx",
          "code": "import { useState } from \"react\";\nfunction Profile() {\nconst [user, setUser] = useState({\n});\nreturn (\n<div>\n<button\nonClick={() =>\nsetUser(prev => ({\n}))\n}\n</button>\n</div>\n);\n}\nexport default Profile;\nsetUser(prev => ({\n}));"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "You can store related data together in an object. Example name: \"Mitul\", age: 24, city: \"Ahmedabad\" <h2>{user.name}</h2> <p>Age: {user.age}</p> <p>City: {user.city}</p>...",
        "whyItMatters": "Understanding State with Objects helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t8",
      "title": "3.8 State with Arrays",
      "readTime": "5 min read",
      "summary": "Arrays in state are useful for lists such as tasks, products, students, and notifications. Example — Adding an Item 9 <ul> <li key={`${todo}-${index}`}>{todo}</li> ))} The...",
      "analogy": null,
      "challengeGoal": "Master State with Arrays and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "State with Arrays",
          "body": "Arrays in state are useful for lists such as tasks, products, students, and notifications. Example — Adding an Item 9 <ul> <li key={`${todo}-${index}`}>{todo}</li> ))} The spread syntax creates a new array containing the existing items and the new item. Removing an Item The filter() method creates a new array that excludes Banana. Updating an Item The new array contains Orange instead of Banana. Key Array Methods for State Method Purpose map() Transform or update items filter() Remove items by condition ...spread Copy and add items 10 Method Purpose find() Find a matching item includes() Check whether a value exists Remember: methods such as map() and filter() return new arrays, making them useful for immutable updates.",
          "codeTitle": "StatewithArrays.jsx",
          "code": "import { useState } from \"react\";\nfunction TodoList() {\nconst [todos, setTodos] = useState([\"Learn HTML\"]);\nfunction addTodo() {\nsetTodos(prev => [...prev, \"Learn React\"]);\n}\nreturn (\n<div>\n{todos.map((todo, index) => (\n</ul>\n<button onClick={addTodo}>Add Todo</button>\n</div>\n);\n}\nexport default TodoList;\nconst [items, setItems] = useState([\"Apple\", \"Banana\", \"Mango\"]);\nfunction removeBanana() {\nsetItems(prev => prev.filter(item => item !== \"Banana\"));\n}\nconst [items, setItems] = useState([\"Apple\", \"Banana\", \"Mango\"]);\nfunction updateBanana() {\nsetItems(prev =>\nprev.map(item => item === \"Banana\" ? \"Orange\" : item)\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Arrays in state are useful for lists such as tasks, products, students, and notifications. Example — Adding an Item 9 <ul> <li key={`${todo}-${index}`}>{todo}</li> ))} The...",
        "whyItMatters": "Understanding State with Arrays helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t9",
      "title": "3.9 Immutability Rules",
      "readTime": "5 min read",
      "summary": "Immutability means avoiding direct changes to existing state objects and arrays. Instead, create a new object or array and pass it to the setter. Incorrect — Mutating an...",
      "analogy": null,
      "challengeGoal": "Master Immutability Rules and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "Immutability Rules",
          "body": "Immutability means avoiding direct changes to existing state objects and arrays. Instead, create a new object or array and pass it to the setter. Incorrect — Mutating an Object user.name = \"Rahul\"; setUser(user); This changes the existing object rather than creating a new one. Correct — Creating a New Object ...prev, name: \"Rahul\" Incorrect — Mutating an Array items.push(\"React\"); setItems(items); push() changes the existing array. Correct — Creating a New Array 11 Common Immutable Patterns Operation Recommended pattern Update a nested object Copy each changed level Updating Nested Objects ...prev, address: { ...prev.address, city: \"Surat\" Copying only the outer object is not enough if you also directly mutate a nested object. Copy each level you need to change.",
          "codeTitle": "ImmutabilityRules.jsx",
          "code": "setUser(prev => ({\n}));\nsetItems(prev => [...prev, \"React\"]);\nAdd to an array setItems(prev => [...prev, item])\nRemove from an array setItems(prev => prev.filter(...))\nUpdate an array item setItems(prev => prev.map(...))\nAdd/update object properties setUser(prev => ({ ...prev, name: \"Rahul\" }))\nsetUser(prev => ({\n}\n}));"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Immutability means avoiding direct changes to existing state objects and arrays. Instead, create a new object or array and pass it to the setter. Incorrect — Mutating an...",
        "whyItMatters": "Understanding Immutability Rules helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t10",
      "title": "3.10 Batching of State Updates",
      "readTime": "5 min read",
      "summary": "Batching means React groups multiple state updates together to reduce unnecessary renders. Example setName(\"Rahul\"); <h2>Count: {count}</h2> <h2>Name: {name}</h2> 12 React...",
      "analogy": null,
      "challengeGoal": "Master Batching of State Updates and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-10",
          "heading": "Batching of State Updates",
          "body": "Batching means React groups multiple state updates together to reduce unnecessary renders. Example setName(\"Rahul\"); <h2>Count: {count}</h2> <h2>Name: {name}</h2> 12 React generally batches these updates in the same event handler and renders the component once for the group of updates. Important Points React batches many state updates to improve performance. Batching does not mean state updates are ignored. Functional updates are processed in order. React 18 and later support automatic batching in more situations, including many asynchronous callbacks when using a modern React root. Do not depend on every setter causing an immediate render.",
          "codeTitle": "BatchingofStateUpdates.jsx",
          "code": "import { useState } from \"react\";\nfunction App() {\nconst [count, setCount] = useState(0);\nconst [name, setName] = useState(\"Mitul\");\nfunction handleClick() {\nsetCount(prev => prev + 1);\n}\nreturn (\n<div>\n<button onClick={handleClick}>Update Both</button>\n</div>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Batching means React groups multiple state updates together to reduce unnecessary renders. Example setName(\"Rahul\"); <h2>Count: {count}</h2> <h2>Name: {name}</h2> 12 React...",
        "whyItMatters": "Understanding Batching of State Updates helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t11",
      "title": "3.11 Stale State in Closures",
      "readTime": "5 min read",
      "summary": "A stale state issue occurs when a callback uses a state value captured by an older render. Example setCount(count + 1); setCount(count + 1); setCount(count + 1);...",
      "analogy": null,
      "challengeGoal": "Master Stale State in Closures and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-11",
          "heading": "Stale State in Closures",
          "body": "A stale state issue occurs when a callback uses a state value captured by an older render. Example setCount(count + 1); setCount(count + 1); setCount(count + 1); <h2>{count}</h2> Increase Three Times • • • • 13 If the count is 0 , clicking the button makes it 1 , not 3 , because all three calls read count from the same render. Correct Version Now each update uses the pending result of the previous update. Stale State in Asynchronous Callbacks setCount(count + 1); This callback uses the count value captured when handleClick ran. If the intention is to increment the latest state when the timer fires, use: The functional updater receives the latest pending state when React processes the update.",
          "codeTitle": "StaleStateinClosures.jsx",
          "code": "import { useState } from \"react\";\nfunction Counter() {\nconst [count, setCount] = useState(0);\nfunction increaseThreeTimes() {\n}\nreturn (\n<div>\n<button onClick={increaseThreeTimes}>\n</button>\n</div>\n);\n}\nexport default Counter;\nfunction increaseThreeTimes() {\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\n}\nfunction handleClick() {\nsetTimeout(() => {\n}, 1000);\n}\nfunction handleClick() {\nsetTimeout(() => {\nsetCount(prev => prev + 1);\n}, 1000);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A stale state issue occurs when a callback uses a state value captured by an older render. Example setCount(count + 1); setCount(count + 1); setCount(count + 1);...",
        "whyItMatters": "Understanding Stale State in Closures helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t12",
      "title": "3.12 Derived State vs Stored State",
      "readTime": "5 min read",
      "summary": "Derived state is a value you calculate from props or existing state. 14 Example — Avoid Unnecessary State <p>Price: {price}</p> <p>Quantity: {quantity}</p> <p>Total:...",
      "analogy": null,
      "challengeGoal": "Master Derived State vs Stored State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-12",
          "heading": "Derived State vs Stored State",
          "body": "Derived state is a value you calculate from props or existing state. 14 Example — Avoid Unnecessary State <p>Price: {price}</p> <p>Quantity: {quantity}</p> <p>Total: {total}</p> Add One Here: price is stored state. quantity is stored state. total is derived from those two values. There is no need to store total separately because React can calculate it during rendering. Why Avoid Redundant State? If total were stored separately, you would need to keep it synchronized every time price or quantity changed. That creates opportunities for bugs. General Rule Store the minimum information needed. Calculate values that can be derived from existing props or state. For expensive calculations, consider optimization tools such as useMemo only when needed. • • • 15",
          "codeTitle": "DerivedStatevsStoredSt.jsx",
          "code": "Stored state is data you explicitly keep using useState() .\nimport { useState } from \"react\";\nfunction Cart() {\nconst [price, setPrice] = useState(100);\nconst [quantity, setQuantity] = useState(2);\nconst total = price * quantity;\nreturn (\n<div>\n<button onClick={() => setQuantity(prev => prev + 1)}>\n</button>\n</div>\n);\n}\nexport default Cart;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Derived state is a value you calculate from props or existing state. 14 Example — Avoid Unnecessary State <p>Price: {price}</p> <p>Quantity: {quantity}</p> <p>Total:...",
        "whyItMatters": "Understanding Derived State vs Stored State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t13",
      "title": "3.13 Lifting State Up",
      "readTime": "5 min read",
      "summary": "Lifting state up means moving shared state into the closest common parent of the components that need it. This allows multiple components to read and update the same data....",
      "analogy": null,
      "challengeGoal": "Master Lifting State Up and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-13",
          "heading": "Lifting State Up",
          "body": "Lifting state up means moving shared state into the closest common parent of the components that need it. This allows multiple components to read and update the same data. Example Imagine two components: TemperatureInput changes the temperature. TemperatureDisplay displays it. If both components need the same temperature, keep the state in their common parent and pass the value and callback through props. type=\"number\" value={temperature} /> <TemperatureInput temperature={temperature} onTemperatureChange={setTemperature} /> <TemperatureDisplay temperature={temperature} /> • • 16 How It Works App owns the temperature state. TemperatureInput receives the current value and a callback. When the input changes, it calls the callback. App updates the state. React renders both components with the updated value. When Should You Lift State Up? Lift state up when: Two or more components need the same data. One component changes data that another component displays. You want a single source of truth for shared data. Do not lift all state to the top of the application automatically. Keep...",
          "codeTitle": "LiftingStateUp.jsx",
          "code": "import { useState } from \"react\";\nfunction TemperatureInput({ temperature, onTemperatureChange }) {\nreturn (\n<input\nonChange={event => onTemperatureChange(event.target.value)}\n);\n}\nfunction TemperatureDisplay({ temperature }) {\nreturn <h2>Temperature: {temperature}°C</h2>;\n}\nfunction App() {\nconst [temperature, setTemperature] = useState(\"25\");\nreturn (\n<div>\n</div>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Lifting state up means moving shared state into the closest common parent of the components that need it. This allows multiple components to read and update the same data....",
        "whyItMatters": "Understanding Lifting State Up helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t14",
      "title": "3.14 Complete Example — Counter App",
      "readTime": "3 min read",
      "summary": "This example combines state, functional updates, and derived values. <h1>Counter App</h1> <h2>Count: {count}</h2> <h3>Doubled: {doubledCount}</h3> Increase Decrease Reset 1....",
      "analogy": null,
      "challengeGoal": "Master Complete Example — Counter App and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-14",
          "heading": "Complete Example — Counter App",
          "body": "This example combines state, functional updates, and derived values. <h1>Counter App</h1> <h2>Count: {count}</h2> <h3>Doubled: {doubledCount}</h3> Increase Decrease Reset 1. 2. 3. 4. 5. • • • 17 > Increase by 3 Concepts Used Setter functions to update state. Functional updates to increment safely. Derived state to calculate doubledCount . Batching when multiple updates occur in one event handler.",
          "codeTitle": "CompleteExampleCounter.jsx",
          "code": "import { useState } from \"react\";\nfunction CounterApp() {\nconst [count, setCount] = useState(0);\nconst doubledCount = count * 2;\nreturn (\n<div>\n<button onClick={() => setCount(prev => prev + 1)}>\n</button>\n<button onClick={() => setCount(prev => prev - 1)}>\n</button>\n<button onClick={() => setCount(0)}>\n</button>\n<button\nonClick={() => {\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\n}}\n</button>\n</div>\n);\n}\nexport default CounterApp;\nuseState()  to store the count."
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "This example combines state, functional updates, and derived values. <h1>Counter App</h1> <h2>Count: {count}</h2> <h3>Doubled: {doubledCount}</h3> Increase Decrease Reset 1....",
        "whyItMatters": "Understanding Complete Example — Counter App helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m3-t15",
      "title": "3.15 Common Mistakes",
      "readTime": "5 min read",
      "summary": "Mistake 1 — Calling the Setter Incorrectly Incorrect: This calls the setter during rendering. Correct: Mistake 2 — Directly Changing State Incorrect: user.age = 25;...",
      "analogy": null,
      "challengeGoal": "Master Common Mistakes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-15",
          "heading": "Common Mistakes",
          "body": "Mistake 1 — Calling the Setter Incorrectly Incorrect: This calls the setter during rendering. Correct: Mistake 2 — Directly Changing State Incorrect: user.age = 25; setUser(user); Correct: • • • • • 18 ...prev, age: 25 Mistake 3 — Forgetting to Preserve Object Properties Incorrect: setUser({ name: \"Rahul\" }); This replaces the object with one containing only name . Correct when preserving the other properties: ...prev, name: \"Rahul\" Mistake 4 — Mutating an Array Incorrect: items.push(\"React\"); setItems(items); Correct: Mistake 5 — Using the Same Render's State for Several Updates Incorrect for incrementing three times: setCount(count + 1); setCount(count + 1); setCount(count + 1); Correct: 19 Mistake 6 — Storing Values You Can Easily Calculate Avoid maintaining separate state for a value such as total = price * quantity when it can be calculated during rendering.",
          "codeTitle": "CommonMistakes.jsx",
          "code": "<button onClick={setCount(count + 1)}>Increase</button>\n<button onClick={() => setCount(count + 1)}>Increase</button>\nsetUser(prev => ({\n}));\nsetUser(prev => ({\n}));\nsetItems(prev => [...prev, \"React\"]);\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);\nsetCount(prev => prev + 1);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Mistake 1 — Calling the Setter Incorrectly Incorrect: This calls the setter during rendering. Correct: Mistake 2 — Directly Changing State Incorrect: user.age = 25;...",
        "whyItMatters": "Understanding Common Mistakes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m3-q1",
      "type": "Predict Output",
      "difficulty": "Medium",
      "prompt": "If `count` is 0 and a click runs `setCount(count + 1); setCount(count + 1);`, what is `count` after one click?",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "correctIndex": 1,
      "hint": "React batches updates using the same snapshot of count (0).",
      "answer": "1 — Use functional updates `prev => prev + 1` to get 2."
    },
    {
      "id": "m3-q2",
      "type": "Fix the Bug",
      "difficulty": "Medium",
      "prompt": "How do you update `user.city` inside `useState({ name: 'Asha', city: 'Pune' })` immutably?",
      "hint": "Spread the previous object first.",
      "answer": "setUser(prev => ({ ...prev, city: 'Ahmedabad' }))"
    }
  ],
  "interviewQs": [
    {
      "id": "m3-iq1",
      "q": "What is Lazy Initial State?",
      "a": "Passing a function `useState(() => compute())` so expensive initialization runs only once on initial mount."
    },
    {
      "id": "m3-iq2",
      "q": "When should you lift state up?",
      "a": "When two sibling components need to share or stay synced on the same data, move useState to their closest common parent."
    }
  ],
  "miniProjects": [
    {
      "id": "m3-proj1",
      "title": "Interactive Product Cart",
      "difficulty": "Intermediate",
      "description": "Shopping cart with Add, + / - quantity, Remove, and live derived subtotal + tax.",
      "steps": [
        "Display products with ₹ price",
        "Store cart items in useState array",
        "Use functional updates + map() for qty",
        "Compute total as derived state (no extra useState)"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "setCount(prev => prev + 1)",
      "note": "Safe functional state update"
    },
    {
      "item": "useState(() => init())",
      "note": "Lazy initial state"
    },
    {
      "item": "[...prev, item]",
      "note": "Immutable array update"
    }
  ]
};
