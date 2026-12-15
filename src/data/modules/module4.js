// Module 4 course content with topic-specific learning guides.
export const module4 = {
  "id": "m4",
  "number": 4,
  "shortTitle": "Event Handling",
  "title": "Module 4: Event Handling in React",
  "level": "Beginner",
  "sourcePdf": "4.pdf",
  "topics": [
    {
      "id": "m4-t1",
      "title": "4.1 onClick, onChange, onSubmit",
      "readTime": "5 min read",
      "summary": "These are the three most common events in React. onClick - runs when something is clicked CODE alert(\"Hello!\"); OUTPUT Clicking the button shows a popup saying Hello!...",
      "analogy": {
        "title": "The Universal Travel Charger (Synthetic Events)",
        "text": "React wraps native browser events into a SyntheticEvent adapter so e.target.value, e.preventDefault(), and e.stopPropagation() work identically in every browser."
      },
      "challengeGoal": "Master onClick, onChange, onSubmit and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Event Handling",
        "fileName": "EventBubbling.jsx",
        "demoType": "events-bubbling",
        "starterCode": "<button onClick={() => alert(\"Welcome!\")}>Click</button>\n=> sayHi()}."
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "onClick, onChange, onSubmit",
          "body": "These are the three most common events in React. onClick - runs when something is clicked CODE alert(\"Hello!\"); OUTPUT Clicking the button shows a popup saying Hello! IMPORTANT immediately when the page loads, not when you click. onChange - runs when an input's value changes CODE <p>Hello, {name}</p> OUTPUT If you type Ravi, the page shows Hello, Ravi and updates with every letter you type. onSubmit - runs when a form is submitted React Event Handling - Beginner Guide Page 3 CODE e.preventDefault(); alert(\"Form submitted!\"); <form onSubmit={handleSubmit}> OUTPUT Clicking Send shows \"Form submitted!\" and the page does not reload.",
          "codeTitle": "onClickonChangeonSubmi.jsx",
          "code": "function App() {\n  function sayHello() {\n  }\n  return <button onClick={sayHello}>Click Me</button>;\n}\nWrite onClick={sayHello}, not onClick={sayHello()}. With the brackets, the function runs\nimport { useState } from \"react\";\nfunction App() {\n  const [name, setName] = useState(\"\");\n  return (\n    <div>\n      <input onChange={(e) => setName(e.target.value)} />\n    </div>\n  );\n}\nfunction App() {\n  function handleSubmit(e) {\n  }\n  return (\n      <input placeholder=\"Your name\" />\n      <button type=\"submit\">Send</button>\n    </form>\n  );\n}"
        }
      ],
      "commonMistake": {
        "title": "Calling a handler immediately during render",
        "brokenCode": "<button onClick={sayHi()}>Hi</button> // BUG: runs immediately!",
        "fixedCode": "<button onClick={sayHi}>Hi</button> // or () => sayHi('Riya')"
      },
      "learningGuide": {
        "overview": "These are the three most common events in React. onClick - runs when something is clicked CODE alert(\"Hello!\"); OUTPUT Clicking the button shows a popup saying Hello!...",
        "whyItMatters": "Understanding onClick, onChange, onSubmit helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t2",
      "title": "4.2 Synthetic Events",
      "readTime": "5 min read",
      "summary": "When you click a button, the browser creates its own event. React wraps it in its own version called a SyntheticEvent. Why? Chrome, Safari and Firefox handle events slightly...",
      "analogy": null,
      "challengeGoal": "Master Synthetic Events and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Synthetic Events",
          "body": "When you click a button, the browser creates its own event. React wraps it in its own version called a SyntheticEvent. Why? Chrome, Safari and Firefox handle events slightly differently. React's wrapper makes them all behave the same way, so you do not have to worry about browser differences. TIP Think of it like a universal phone charger: it works the same no matter which plug is on the wall. You use it exactly like a normal event. You do not need to do anything special.",
          "codeTitle": "SyntheticEvents.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "When you click a button, the browser creates its own event. React wraps it in its own version called a SyntheticEvent. Why? Chrome, Safari and Firefox handle events slightly...",
        "whyItMatters": "Understanding Synthetic Events helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t3",
      "title": "4.3 The Event Object",
      "readTime": "5 min read",
      "summary": "React automatically gives your handler an event object (usually named e or event). It holds information about what happened. CODE console.log(e.type); // what kind of event...",
      "analogy": null,
      "challengeGoal": "Master The Event Object and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "The Event Object",
          "body": "React automatically gives your handler an event object (usually named e or event). It holds information about what happened. CODE console.log(e.type); // what kind of event console.log(e.target); // which element triggered it console.log(e.target.value); // value (for inputs) OUTPUT When you type \"a\", the console shows: change a React Event Handling - Beginner Guide Page 4 Property Meaning e.type Type of event (click, change, etc.) e.target The element that triggered the event e.target.value The current value of an input",
          "codeTitle": "TheEventObject.jsx",
          "code": "function App() {\n  function handleChange(e) {\n  }\n  return <input onChange={handleChange} />;\n}\n<input>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React automatically gives your handler an event object (usually named e or event). It holds information about what happened. CODE console.log(e.type); // what kind of event...",
        "whyItMatters": "Understanding The Event Object helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t4",
      "title": "4.4 Passing Arguments to Handlers",
      "readTime": "3 min read",
      "summary": "Sometimes you want to send extra data to your function. Use an arrow function. CODE alert(\"Hello, \" + name); OUTPUT First button shows Hello, Amit. Second button shows Hello,...",
      "analogy": null,
      "challengeGoal": "Master Passing Arguments to Handlers and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Passing Arguments to Handlers",
          "body": "Sometimes you want to send extra data to your function. Use an arrow function. CODE alert(\"Hello, \" + name); OUTPUT First button shows Hello, Amit. Second button shows Hello, Sara. Passing your own argument and the event together: CODE",
          "codeTitle": "PassingArgumentstoHand.jsx",
          "code": "function App() {\n  function greet(name) {\n  }\n  return (\n    <div>\n      <button onClick={() => greet(\"Amit\")}>Greet Amit</button>\n      <button onClick={() => greet(\"Sara\")}>Greet Sara</button>\n    </div>\n  );\n}\n<button onClick={(e) => greet(\"Amit\", e)}>Greet</button>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Sometimes you want to send extra data to your function. Use an arrow function. CODE alert(\"Hello, \" + name); OUTPUT First button shows Hello, Amit. Second button shows Hello,...",
        "whyItMatters": "Understanding Passing Arguments to Handlers helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t5",
      "title": "4.5 preventDefault() and stopPropagation()",
      "readTime": "5 min read",
      "summary": "preventDefault() - stops the browser's default behavior Some elements do things automatically. A form reloads the page. A link opens a new page. preventDefault() cancels...",
      "analogy": null,
      "challengeGoal": "Master preventDefault() and stopPropagation() and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "preventDefault() and stopPropagation()",
          "body": "preventDefault() - stops the browser's default behavior Some elements do things automatically. A form reloads the page. A link opens a new page. preventDefault() cancels that. CODE e.preventDefault(); alert(\"Link clicked, but Google did not open!\"); OUTPUT Clicking the link shows the alert, and the browser does not go to Google. React Event Handling - Beginner Guide Page 5 stopPropagation() - stops the event from reaching parent elements This makes more sense after the next section on bubbling.",
          "codeTitle": "preventDefaultandstopP.jsx",
          "code": "function App() {\n  function handleClick(e) {\n  }\n  return <a href=\"https://google.com\" onClick={handleClick}>Go to Google</a>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "preventDefault() - stops the browser's default behavior Some elements do things automatically. A form reloads the page. A link opens a new page. preventDefault() cancels...",
        "whyItMatters": "Understanding preventDefault() and stopPropagation() helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t6",
      "title": "4.6 Event Bubbling and Capturing",
      "readTime": "5 min read",
      "summary": "Bubbling (the default) When you click an inner element, the event bubbles up to its parents, like a bubble rising in water. CODE Click Me OUTPUT Click the button, console...",
      "analogy": null,
      "challengeGoal": "Master Event Bubbling and Capturing and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Event Bubbling and Capturing",
          "body": "Bubbling (the default) When you click an inner element, the event bubbles up to its parents, like a bubble rising in water. CODE Click Me OUTPUT Click the button, console shows: Button clicked Parent clicked The button's handler runs first. Then the event bubbles up and the parent's handler runs. Stopping the bubble with stopPropagation() CODE e.stopPropagation(); console.log(\"Button clicked\"); > Click Me OUTPUT Console shows only: Button clicked The parent's handler does not run now. Capturing (the opposite direction) Capturing means the event travels down from the parent to the child before bubbling back up. It is rarely needed. To use it, add Capture to the event name. React Event Handling - Beginner Guide Page 6 CODE OUTPUT Console shows: Parent (capture) Button Phase Direction Order Capturing Parent down to Child First Bubbling Child up to Parent Last (default)",
          "codeTitle": "EventBubblingandCaptur.jsx",
          "code": "function App() {\n  return (\n    <div onClick={() => console.log(\"Parent clicked\")}>\n      <button onClick={() => console.log(\"Button clicked\")}>\n      </button>\n    </div>\n  );\n}\n<button\n  onClick={(e) => {\n  }}\n</button>\n<div onClickCapture={() => console.log(\"Parent (capture)\")}>\n  <button onClick={() => console.log(\"Button\")}>Click</button>\n</div>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Bubbling (the default) When you click an inner element, the event bubbles up to its parents, like a bubble rising in water. CODE Click Me OUTPUT Click the button, console...",
        "whyItMatters": "Understanding Event Bubbling and Capturing helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m4-t7",
      "title": "4.7 Inline vs Separate Handler Functions",
      "readTime": "5 min read",
      "summary": "Inline - written directly inside JSX CODE Good for short, simple actions. Separate - written as a named function CODE alert(\"Hi!\"); console.log(\"Button was clicked\"); Good...",
      "analogy": null,
      "challengeGoal": "Master Inline vs Separate Handler Functions and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "Inline vs Separate Handler Functions",
          "body": "Inline - written directly inside JSX CODE Good for short, simple actions. Separate - written as a named function CODE alert(\"Hi!\"); console.log(\"Button was clicked\"); Good for longer or reusable logic. It is also easier to read. Inline Separate Best for Short code Longer code Readability Can get messy Cleaner Reusable? No Yes Quick Summary  onClick / onChange / onSubmit are the most common events.  Synthetic events are React's wrapper so events work the same in all browsers.  The event object (e) gives information about what happened. React Event Handling - Beginner Guide Page 7  preventDefault() stops default browser actions.  stopPropagation() stops the event from bubbling to parents.  Use separate functions for longer code and inline for short code.",
          "codeTitle": "InlinevsSeparateHandle.jsx",
          "code": "<button onClick={() => alert(\"Hi!\")}>Click</button>\nfunction App() {\n  function handleClick() {\n    // many more lines...\n  }\n  return <button onClick={handleClick}>Click</button>;\n}\n Use an arrow function to pass arguments."
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Inline - written directly inside JSX CODE Good for short, simple actions. Separate - written as a named function CODE alert(\"Hi!\"); console.log(\"Button was clicked\"); Good...",
        "whyItMatters": "Understanding Inline vs Separate Handler Functions helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m4-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "Which method prevents a button click from also triggering its parent `div`'s onClick?",
      "options": [
        "e.preventDefault()",
        "e.stopPropagation()",
        "e.stopBubble()",
        "return false"
      ],
      "correctIndex": 1,
      "hint": "One stops default browser behavior; the other stops bubbling up the DOM.",
      "answer": "e.stopPropagation() stops the event from bubbling to parent handlers."
    }
  ],
  "interviewQs": [
    {
      "id": "m4-iq1",
      "q": "What is a SyntheticEvent?",
      "a": "React's cross-browser wrapper around native browser events providing consistent APIs."
    }
  ],
  "miniProjects": [
    {
      "id": "m4-proj1",
      "title": "Clickable Card with Nested Action Buttons",
      "difficulty": "Beginner",
      "description": "Card opens details on click while nested Like/Delete buttons stop propagation cleanly.",
      "steps": [
        "Add onClick on outer card",
        "Add Like & Delete buttons inside",
        "Use e.stopPropagation() on button clicks"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "onClick={() => fn(id)}",
      "note": "Pass arguments safely"
    },
    {
      "item": "e.preventDefault()",
      "note": "Stop form reload"
    },
    {
      "item": "e.stopPropagation()",
      "note": "Stop bubbling to parents"
    }
  ]
};
