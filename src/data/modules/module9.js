// Module 9 course content with topic-specific learning guides.
export const module9 = {
  "id": "m9",
  "number": 9,
  "shortTitle": "useRef & DOM Access",
  "title": "Module 9: useRef & DOM Access (React 18 & 19)",
  "level": "Intermediate",
  "sourcePdf": "9.pdf",
  "topics": [
    {
      "id": "m9-t1",
      "title": "9.1 What is useRef?",
      "readTime": "5 min read",
      "summary": "useRef gives you a box that React keeps for you between renders. The box is a plain object with one property, current. myRef.current // read what is inside myRef.current = 5;...",
      "analogy": {
        "title": "Whiteboard vs. Pocket Sticky-Note",
        "text": "useState writes on a public whiteboard (triggers re-render). useRef writes on a pocket sticky-note (persists across renders silently with zero re-render)."
      },
      "challengeGoal": "Master What is useRef? and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: useRef & DOM Access",
        "fileName": "FocusInput.jsx",
        "demoType": "ref-focus",
        "starterCode": "import { useRef } from \"react\";\nconst myRef = useRef(0);       // creates the box: { current: 0 }\nIt is an object Always { current: ... }. The value you give useRef(...) is the starting current"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "What is useRef?",
          "body": "useRef gives you a box that React keeps for you between renders. The box is a plain object with one property, current. myRef.current // read what is inside myRef.current = 5; // put a new value inside Fact Meaning It stays the same React gives you the same box on every render Changing it does not re-render You can change ref.current any time and the screen does not update Real-life example: State is the big whiteboard in a classroom. When someone changes it, everyone looks up and the room updates. A ref is a sticky note in your pocket. You can write on it any time, but nobody in the room notices. A ref is useful for two things: Use Example 1. Holding a DOM element Focus an input, scroll, measure, play a video (sections 2 and 3)",
          "codeTitle": "WhatisuseRef.jsx",
          "code": "import { useRef } from \"react\";\nconst myRef = useRef(0);       // creates the box: { current: 0 }\nIt is an object Always { current: ... }. The value you give useRef(...) is the starting current"
        }
      ],
      "commonMistake": {
        "title": "Expecting UI to re-render when changing ref.current",
        "brokenCode": "const c = useRef(0);\n<button onClick={() => c.current++}>{c.current}</button> // UI stays 0!",
        "fixedCode": "const [c, setC] = useState(0); // Use state for visible UI!"
      },
      "learningGuide": {
        "overview": "useRef gives you a box that React keeps for you between renders. The box is a plain object with one property, current. myRef.current // read what is inside myRef.current = 5;...",
        "whyItMatters": "Understanding What is useRef? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t2",
      "title": "9.2 Holding a changing value A timer id, the previous value (section 4)",
      "readTime": "5 min read",
      "summary": "Golden rule: Do not read or write ref.current while the component is rendering. Use it inside event handlers and effects. (Setting it up once, on the first render, is the...",
      "analogy": null,
      "challengeGoal": "Master Holding a changing value A timer id, the previous value (section 4) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Holding a changing value A timer id, the previous value (section 4)",
          "body": "Golden rule: Do not read or write ref.current while the component is rendering. Use it inside event handlers and effects. (Setting it up once, on the first render, is the only exception.) React: useRef and DOM Access | Page 2 2. Accessing DOM Elements To get a real HTML element, do two steps: Step What to do 2 Put it on an element: <h1 ref={myRef}> After the element appears on the screen, React puts the element into myRef.current. When the element is removed, React sets it back to null. console.log(\"render: current =\", headingRef.current); console.log(\"effect: tag =\", headingRef.current.tagName); console.log(\"effect: text =\", headingRef.current.textContent); Output (console): render: current = null effect: tag = H1 effect: text = Hello When ref.current is... During the first render null (the element does not exist yet) In an effect, or an event handler The real DOM element After the element is removed null again Once you have the element, you can use any normal DOM method: You want to... Use Put the cursor in an input ref.current.focus() Scroll to an element...",
          "codeTitle": "HoldingachangingvalueA.jsx",
          "code": "1 Create a ref: const myRef = useRef(null);\nfunction Demo() {\n  const headingRef = useRef(null);\n  useEffect(() => {\n  }, []);\n  return <h1 ref={headingRef}>Hello</h1>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Golden rule: Do not read or write ref.current while the component is rendering. Use it inside event handlers and effects. (Setting it up once, on the first render, is the...",
        "whyItMatters": "Understanding Holding a changing value A timer id, the previous value (section 4) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t3",
      "title": "9.3 Focusing an Input",
      "readTime": "5 min read",
      "summary": "This is the most common use of useRef. Click a button, and the cursor jumps into the input. inputRef.current.focus(); Output (on screen): Page loads: the input is not focused...",
      "analogy": null,
      "challengeGoal": "Master Focusing an Input and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Focusing an Input",
          "body": "This is the most common use of useRef. Click a button, and the cursor jumps into the input. inputRef.current.focus(); Output (on screen): Page loads: the input is not focused Click \"Focus the input\": the cursor is now inside the input Focus automatically when the component appears Use an effect that runs once, after the first render. inputRef.current.focus(); Output (on screen): Page loads: the cursor is already inside the input React: useRef and DOM Access | Page 4 Scroll to an element bottomRef.current.scrollIntoView({ behavior: \"smooth\" }); <p ref={bottomRef}>The bottom</p> Output (on screen): Click \"Go to bottom\": the page scrolls smoothly to \"The bottom\"",
          "codeTitle": "FocusinganInput.jsx",
          "code": "function FocusDemo() {\n  const inputRef = useRef(null);\n  function handleClick() {\n  }\n  return (\n    <div>\n      <input ref={inputRef} />\n      <button onClick={handleClick}>Focus the input</button>\n    </div>\n  );\n}\nfunction AutoFocus() {\n  const inputRef = useRef(null);\n  useEffect(() => {\n  }, []);\n  return <input ref={inputRef} placeholder=\"Search...\" />;\n}\nfunction ScrollDemo() {\n  const bottomRef = useRef(null);\n  function goToBottom() {\n  }\n  return (\n    <div>\n      <button onClick={goToBottom}>Go to bottom</button>\n      <div style={{ height: 2000 }}>A very long page...</div>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "This is the most common use of useRef. Click a button, and the cursor jumps into the input. inputRef.current.focus(); Output (on screen): Page loads: the input is not focused...",
        "whyItMatters": "Understanding Focusing an Input helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t4",
      "title": "9.4 Storing Mutable Values (Timers, Previous Value)",
      "readTime": "5 min read",
      "summary": "A ref can also hold any value that: Needs to... Why a ref fits Survive re-renders The same box is kept every time Be changed freely You just write ref.current = ... Not be...",
      "analogy": null,
      "challengeGoal": "Master Storing Mutable Values (Timers, Previous Value) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Storing Mutable Values (Timers, Previous Value)",
          "body": "A ref can also hold any value that: Needs to... Why a ref fits Survive re-renders The same box is kept every time Be changed freely You just write ref.current = ... Not be shown on the screen So no re-render is needed Example 1: A timer id (stopwatch) When you start a timer, you get an id. You need that id later to stop the timer. The id is not shown on the screen, so a ref is perfect. React: useRef and DOM Access | Page 5 if (intervalRef.current !== null) return; // already running clearInterval(intervalRef.current); intervalRef.current = null; <p>{seconds} seconds</p> Output (on screen): Click Start: 1 seconds, 2 seconds, 3 seconds ... Click Stop: the number stops. Click Start again to continue. on every render. After the first tick, the component re-renders, id becomes null again, and stop() cannot find the timer. The timer would never stop. A ref keeps its value. React: useRef and DOM Access | Page 6 Example 2: The previous value A ref can remember what a value was last time. Here is a small custom hook, usePrevious: ref.current = value; // runs AFTER the render return...",
          "codeTitle": "StoringMutableValuesTi.jsx",
          "code": "function Stopwatch() {\n  const [seconds, setSeconds] = useState(0);\n  const intervalRef = useRef(null);\n  function start() {\n    intervalRef.current = setInterval(() => {\n      setSeconds((s) => s + 1);\n    }, 1000);\n  }\n  function stop() {\n  }\n  useEffect(() => {\n    return () => clearInterval(intervalRef.current);   // clean up on unmount\n  }, []);\n  return (\n    <div>\n      <button onClick={start}>Start</button>\n      <button onClick={stop}>Stop</button>\n    </div>\n  );\n}\nWhy not a normal variable? A variable like let id = null inside the component is created again\nfunction usePrevious(value) {\n  const ref = useRef();\n  useEffect(() => {\n  }, [value]);\n}\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  const previous = usePrevious(count);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A ref can also hold any value that: Needs to... Why a ref fits Survive re-renders The same box is kept every time Be changed freely You just write ref.current = ... Not be...",
        "whyItMatters": "Understanding Storing Mutable Values (Timers, Previous Value) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t5",
      "title": "9.5 useRef vs useState",
      "readTime": "5 min read",
      "summary": "useRef useState Changing it re-renders? No Yes How to change it ref.current = value (directly) setValue(value) Screen updates automatically? No Yes Safe to read during...",
      "analogy": null,
      "challengeGoal": "Master useRef vs useState and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "useRef vs useState",
          "body": "useRef useState Changing it re-renders? No Yes How to change it ref.current = value (directly) setValue(value) Screen updates automatically? No Yes Safe to read during render? No, avoid it Yes Survives re-renders? Yes Yes Use it for Things the screen does not show (timer id, DOM node) Things the user sees Let us see the difference in action. Two buttons change two values: <p>ref = {ref.current}, state = {state}</p> Output (on screen): Page loads: ref = 0, state = 0 Click \"ref +1\" two times: ref = 0, state = 0 <- screen did NOT change! Click \"state +1\" one time: ref = 2, state = 1 <- a render happened, now the ref shows 2 The ref really changed to 2 right away, but the screen only updates when React renders. That only happens when the state changes. Easy rule: If the user should see it, use state. If the user does not need to see it, use a ref. React: useRef and DOM Access | Page 8",
          "codeTitle": "useRefvsuseState.jsx",
          "code": "function Compare() {\n  const ref = useRef(0);\n  const [state, setState] = useState(0);\n  return (\n    <div>\n      <button onClick={() => (ref.current = ref.current + 1)}>ref +1</button>\n      <button onClick={() => setState(state + 1)}>state +1</button>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "useRef useState Changing it re-renders? No Yes How to change it ref.current = value (directly) setValue(value) Screen updates automatically? No Yes Safe to read during...",
        "whyItMatters": "Understanding useRef vs useState helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t6",
      "title": "9.6 forwardRef",
      "readTime": "5 min read",
      "summary": "like <FancyInput />? In React 18, this does not work by default: Console (React 18): Warning: Function components cannot be given refs. Attempts to access this ref will fail....",
      "analogy": null,
      "challengeGoal": "Master forwardRef and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "forwardRef",
          "body": "like <FancyInput />? In React 18, this does not work by default: Console (React 18): Warning: Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()? Fix: wrap your component in forwardRef. It gives your component a second argument, ref. You pass that ref on to the inner element. console.log(\"Got:\", inputRef.current.tagName); inputRef.current.focus(); Output (console): Got: INPUT (and the cursor is inside the input) Part What it does (props, ref) The ref arrives as the second argument, not inside props When do you need it? When you build reusable components, like TextInput, Button or SearchBox, and the parent wants to focus or measure the real element inside. React: useRef and DOM Access | Page 9",
          "codeTitle": "forwardRef.jsx",
          "code": "Refs work on normal HTML tags like <input>. But what if the input is inside your own component,\nfunction FancyInput(props) {\n  return <input placeholder={props.placeholder} />;\n}\nfunction Form() {\n  const inputRef = useRef(null);\n  return <FancyInput ref={inputRef} />;      // does not work!\n}\nimport { forwardRef, useRef, useEffect } from \"react\";\nconst FancyInput = forwardRef(function FancyInput(props, ref) {\n  return <input ref={ref} placeholder={props.placeholder} />;\n});\nfunction Form() {\n  const inputRef = useRef(null);\n  useEffect(() => {\n  }, []);\n  return <FancyInput ref={inputRef} placeholder=\"Type here\" />;\n}\nforwardRef(function ...) Lets your component receive the ref that the parent gave\n<input ref={ref} /> Passes the ref down to the real HTML element"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "like <FancyInput />? In React 18, this does not work by default: Console (React 18): Warning: Function components cannot be given refs. Attempts to access this ref will fail....",
        "whyItMatters": "Understanding forwardRef helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t7",
      "title": "9.7 useImperativeHandle",
      "readTime": "5 min read",
      "summary": "With forwardRef alone, the parent gets the whole HTML element. That is a lot of power: the parent can change anything on it. useImperativeHandle lets the child choose exactly...",
      "analogy": null,
      "challengeGoal": "Master useImperativeHandle and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "useImperativeHandle",
          "body": "With forwardRef alone, the parent gets the whole HTML element. That is a lot of power: the parent can change anything on it. useImperativeHandle lets the child choose exactly what to share. The parent only gets the methods you list. focus() { inputRef.current.focus(); clear() { inputRef.current.value = \"\"; <SearchBox ref={boxRef} /> Output (on screen): Page loads: the input shows \"hello\" Click \"Clear\": the input becomes empty Click \"Focus\": the cursor goes into the input The parent can call only what you shared: console.log(Object.keys(boxRef.current)); console.log(boxRef.current.value); Output (console): [ 'focus', 'clear' ] undefined Part Meaning ... }), []) Build the object that the parent receives as ref.current The functions inside The only things the parent is allowed to call The last argument [] Dependency array, like in useEffect React: useRef and DOM Access | Page 10 Use it sparingly. In React, you normally control things with props and state. Use this only for actions that are hard to do with props: focus, scroll, play, pause, reset.",
          "codeTitle": "useImperativeHandle.jsx",
          "code": "import { forwardRef, useImperativeHandle, useRef } from \"react\";\nconst SearchBox = forwardRef(function SearchBox(props, ref) {\n  const inputRef = useRef(null);\n  useImperativeHandle(ref, () => ({\n    },\n    },\n  }), []);\n  return <input ref={inputRef} defaultValue=\"hello\" />;\n});\nfunction Parent() {\n  const boxRef = useRef(null);\n  return (\n    <div>\n      <button onClick={() => boxRef.current.clear()}>Clear</button>\n      <button onClick={() => boxRef.current.focus()}>Focus</button>\n    </div>\n  );\n}\nuseImperativeHandle(ref, () => ({"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "With forwardRef alone, the parent gets the whole HTML element. That is a lot of power: the parent can change anything on it. useImperativeHandle lets the child choose exactly...",
        "whyItMatters": "Understanding useImperativeHandle helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m9-t8",
      "title": "9.8 ref as a Prop (React 19)",
      "readTime": "5 min read",
      "summary": "forwardRef anymore. console.log(\"Got:\", inputRef.current.tagName); inputRef.current.focus(); Output (console): Got: INPUT (and the cursor is inside the input. No warnings.)...",
      "analogy": null,
      "challengeGoal": "Master ref as a Prop (React 19) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "ref as a Prop (React 19)",
          "body": "forwardRef anymore. console.log(\"Got:\", inputRef.current.tagName); inputRef.current.focus(); Output (console): Got: INPUT (and the cursor is inside the input. No warnings.) React 18 React 19 How the child gets the ref forwardRef, as the 2nd argument As a normal prop: { ref } useImperativeHandle works the same way, just with the ref prop: clear() { inputRef.current.value = \"\"; React: useRef and DOM Access | Page 11 Bonus: ref callbacks can clean up (React 19) return a cleanup function, which React calls when the element is removed. console.log(\"attach\", el.tagName); > Hello Output (console): When it appears: attach DIV When it is removed: detach works in React 19. It is just no longer needed, and may be deprecated in a future version. Common Mistakes Mistake What happens Fix Using ref.current during render null on the first render, and unpredictable later Use refs in effects and event handlers Expecting the screen to update when ref.current changes Nothing happens Use useState for anything the user sees Using ref.current.focus() when it is null Error: cannot read properties of...",
          "codeTitle": "refasaPropReact19.jsx",
          "code": "Good news! In React 19, a function component can receive ref as a normal prop. You do not need\n// React 19: no forwardRef needed\nfunction MyInput({ ref, ...rest }) {\n  return <input ref={ref} {...rest} />;\n}\nfunction Form() {\n  const inputRef = useRef(null);\n  useEffect(() => {\n  }, []);\n  return <MyInput ref={inputRef} placeholder=\"Type here\" />;\n}\nCode needed A wrapper function Nothing extra\nPlain function with a ref Warning, ref does not work Works\nfunction SearchBox({ ref }) {\n  const inputRef = useRef(null);\n  useImperativeHandle(ref, () => ({\n    },\n  }), []);\n  return <input ref={inputRef} defaultValue=\"hi\" />;\n}\nA ref can also be a function. React calls it when the element appears. In React 19, that function can\n<div\n  ref={(el) => {\n    return () => console.log(\"detach\");\n  }}\n</div>\nWhich React do I have? Check package.json for the react version, or print it with import { version\n} from \"react\". If you use React 18 or older, use forwardRef. Old code that uses forwardRef still\nfunction Bad() {\n  const ref = useRef(null);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "forwardRef anymore. console.log(\"Got:\", inputRef.current.tagName); inputRef.current.focus(); Output (console): Got: INPUT (and the cursor is inside the input. No warnings.)...",
        "whyItMatters": "Understanding ref as a Prop (React 19) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m9-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "Does updating `myRef.current = 10` trigger a component re-render?",
      "options": [
        "Yes, immediately",
        "Yes, batched",
        "No — never triggers a re-render",
        "Only in React 19"
      ],
      "correctIndex": 2,
      "hint": "Think of the pocket sticky-note analogy.",
      "answer": "No — mutating ref.current never causes a re-render."
    }
  ],
  "interviewQs": [
    {
      "id": "m9-iq1",
      "q": "How did React 19 improve passing refs to custom components?",
      "a": "In React 19, `ref` can be passed as a normal prop without wrapping the component in `forwardRef`."
    }
  ],
  "miniProjects": [
    {
      "id": "m9-proj1",
      "title": "Auto-Focus Login & Smooth Scroll Navigator",
      "difficulty": "Intermediate",
      "description": "Focus invalid inputs automatically on submit, track previous values with usePrevious, and smooth-scroll sections.",
      "steps": [
        "Attach refs to login inputs",
        "Focus empty input on submit",
        "Implement usePrevious(value) hook",
        "Add scrollIntoView({ behavior: 'smooth' }) buttons"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "const ref = useRef(null)",
      "note": "Mutable { current } container"
    },
    {
      "item": "ref.current?.focus()",
      "note": "Direct DOM focus"
    },
    {
      "item": "React 19: function Input({ ref })",
      "note": "Pass ref directly as prop"
    }
  ]
};
