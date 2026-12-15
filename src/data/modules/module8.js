// Module 8 course content with topic-specific learning guides.
export const module8 = {
  "id": "m8",
  "number": 8,
  "shortTitle": "useEffect & Lifecycle",
  "title": "Module 8: useEffect & Component Lifecycle",
  "level": "Intermediate",
  "sourcePdf": "8.pdf",
  "topics": [
    {
      "id": "m8-t1",
      "title": "8.1 What Are Side Effects?",
      "readTime": "5 min read",
      "summary": "A component has one main job: take props and state, and return JSX. This is called rendering. Rendering should be a pure calculation: the same props and state always give the...",
      "analogy": {
        "title": "The Recipe Side-Effect Analogy",
        "text": "Rendering JSX is pure plating. Starting an oven timer, listening to window resize, or fetching from an API are Side Effects that belong in useEffect (with cleanup!)."
      },
      "challengeGoal": "Master What Are Side Effects? and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: useEffect & Lifecycle",
        "fileName": "Stopwatch.jsx",
        "demoType": "effect-stopwatch",
        "starterCode": "function created inside your component is new on every render, so the effect would run every time."
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "What Are Side Effects?",
          "body": "A component has one main job: take props and state, and return JSX. This is called rendering. Rendering should be a pure calculation: the same props and state always give the same JSX. A side effect is anything a component does that reaches outside of that calculation. Examples of side effects Why it is a side effect Fetching data from a server Talks to the outside world Starting a timer (setInterval) Runs on its own, outside of React Changing document.title Changes the page, not the JSX Listening to the window (resize, scroll) Connects to the browser Saving to localStorage Writes to the browser's storage Connecting to a chat server (WebSocket) Opens a connection Real-life example: Think of a recipe. Reading the recipe and planning the meal is rendering. Phoning the shop to order food, or switching on the oven, is a side effect: it changes something outside your plan. Rule: Never run side effects directly in the body of your component. React may render a component many times, and you do not want 10 phone calls. Put side effects inside useEffect.",
          "codeTitle": "WhatAreSideEffects.jsx",
          "code": null
        }
      ],
      "commonMistake": {
        "title": "Making useEffect callback directly async",
        "brokenCode": "useEffect(async () => { await fetchData(); }, []); // BUG!",
        "fixedCode": "useEffect(() => {\n  let ignore = false;\n  (async () => { const d = await fetchData(); if (!ignore) setData(d); })();\n  return () => { ignore = true; };\n}, []);"
      },
      "learningGuide": {
        "overview": "A component has one main job: take props and state, and return JSX. This is called rendering. Rendering should be a pure calculation: the same props and state always give the...",
        "whyItMatters": "Understanding What Are Side Effects? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t2",
      "title": "8.2 useEffect Syntax",
      "readTime": "5 min read",
      "summary": "React: useEffect and Lifecycle | Page 2 Part What it is Dependency array Optional. Tells React when to run the effect again A first example: show the count in the browser tab...",
      "analogy": null,
      "challengeGoal": "Master useEffect Syntax and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "useEffect Syntax",
          "body": "React: useEffect and Lifecycle | Page 2 Part What it is Dependency array Optional. Tells React when to run the effect again A first example: show the count in the browser tab title. document.title = \"Count: \" + count; Output (on screen): Tab title at the start: Count: 0 After clicking the button 2x: Count: 2 Important: The effect runs after React has rendered. So the order is always: render, then effect. console.log(\"render\"); console.log(\"effect\"); Output (console): render effect",
          "codeTitle": "useEffectSyntax.jsx",
          "code": "import { useEffect } from \"react\";\nuseEffect(() => {\n  // 1. The effect: code to run AFTER the component is on the screen\n  return () => {\n    // 2. Cleanup (optional): code to run before the next effect, or on removal\n  };\n}, [dependencies]);    // 3. Dependency array (optional): when to run\nEffect function The code you want to run. React calls it after the screen is updated\nCleanup function Optional. Returned from the effect. Undoes what the effect did\nfunction TitleDemo() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n  }, [count]);\n  return <button onClick={() => setCount(count + 1)}>Clicked {count}</button>;\n}\nfunction Demo() {\n  useEffect(() => {\n  });\n  return <p>Hi</p>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React: useEffect and Lifecycle | Page 2 Part What it is Dependency array Optional. Tells React when to run the effect again A first example: show the count in the browser tab...",
        "whyItMatters": "Understanding useEffect Syntax helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t3",
      "title": "8.3 Dependency Array (none, empty, values)",
      "readTime": "5 min read",
      "summary": "The second argument of useEffect decides when the effect runs. Dependency array When the effect runs Here is a component with all three kinds. It has two buttons: one changes...",
      "analogy": null,
      "challengeGoal": "Master Dependency Array (none, empty, values) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Dependency Array (none, empty, values)",
          "body": "The second argument of useEffect decides when the effect runs. Dependency array When the effect runs Here is a component with all three kinds. It has two buttons: one changes count, the other changes other. React: useEffect and Lifecycle | Page 3 console.log(\"render\"); Output (console): When the page first loads: render effect: no array effect: empty [] effect: [count] After clicking the \"other\" button: render effect: no array After clicking the \"count\" button: render effect: no array effect: [count] Rules for the array: 1. Put every prop, state and variable that the effect uses inside the array. 2. React compares values with Object.is. Numbers, strings and booleans are fine. But an object, array or 3. Use the ESLint rule react-hooks/exhaustive-deps. It tells you when the array is wrong.",
          "codeTitle": "DependencyArraynoneemp.jsx",
          "code": "None: useEffect(fn) After every render\nEmpty: useEffect(fn, []) Once, after the first render (mount)\nValues: useEffect(fn, [a, b]) After the first render, and again when a or b changes\nfunction Demo() {\n  const [count, setCount] = useState(0);\n  const [other, setOther] = useState(0);\n  useEffect(() => { console.log(\"effect: no array\"); });\n  useEffect(() => { console.log(\"effect: empty []\"); }, []);\n  useEffect(() => { console.log(\"effect: [count]\"); }, [count]);\n  return (\n    <div>\n      <button onClick={() => setCount(count + 1)}>count</button>\n      <button onClick={() => setOther(other + 1)}>other</button>\n    </div>\n  );\n}\nfunction created inside your component is new on every render, so the effect would run every time."
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "The second argument of useEffect decides when the effect runs. Dependency array When the effect runs Here is a component with all three kinds. It has two buttons: one changes...",
        "whyItMatters": "Understanding Dependency Array (none, empty, values) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t4",
      "title": "8.4 Cleanup Function",
      "readTime": "5 min read",
      "summary": "Some effects start something: a timer, a listener, a connection. If you never stop it, it keeps running after the component is gone. This is a leak. When Why Before the...",
      "analogy": null,
      "challengeGoal": "Master Cleanup Function and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Cleanup Function",
          "body": "Some effects start something: a timer, a listener, a connection. If you never stop it, it keeps running after the component is gone. This is a leak. When Why Before the effect runs again To clean up the old effect first When the component is removed (unmounts) To stop everything for good React: useEffect and Lifecycle | Page 4 console.log(\"render\", n); console.log(\"effect\", n); Output (console): First time on the screen (n = 0): render 0 effect 0 Parent changes n to 1: render 1 cleanup 0 <- the OLD effect is cleaned first effect 1 Component is removed from the screen: cleanup 1 A real example: listening to the window size setWidth(window.innerWidth); window.addEventListener(\"resize\", handleResize); // start window.removeEventListener(\"resize\", handleResize); // stop Output (on screen): On screen: Window width: 1280px (updates when you resize) When mounted: 1 listener added When removed: that listener removed (cleanup) Without the cleanup, the listener stays alive after the component is gone. If the component appears again, you get two listeners, then three, and so on. React:...",
          "codeTitle": "CleanupFunction.jsx",
          "code": "To stop it, return a function from your effect. React calls it:\nfunction Life({ n }) {\n  useEffect(() => {\n    return () => console.log(\"cleanup\", n);\n  }, [n]);\n  return <p>{n}</p>;\n}\nfunction WindowWidth() {\n  const [width, setWidth] = useState(window.innerWidth);\n  useEffect(() => {\n    function handleResize() {\n    }\n    return () => {\n    };\n  }, []);\n  return <p>Window width: {width}px</p>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Some effects start something: a timer, a listener, a connection. If you never stop it, it keeps running after the component is gone. This is a leak. When Why Before the...",
        "whyItMatters": "Understanding Cleanup Function helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t5",
      "title": "8.5 Component Lifecycle (Mount, Update, Unmount)",
      "readTime": "5 min read",
      "summary": "Every component lives through three stages: Stage What it means How to handle it with useEffect console.log(\"MOUNT: I appeared\"); console.log(\"UNMOUNT: I am leaving\");...",
      "analogy": null,
      "challengeGoal": "Master Component Lifecycle (Mount, Update, Unmount) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Component Lifecycle (Mount, Update, Unmount)",
          "body": "Every component lives through three stages: Stage What it means How to handle it with useEffect console.log(\"MOUNT: I appeared\"); console.log(\"UNMOUNT: I am leaving\"); console.log(\"RENDER: running (mount and every update)\"); Output (console): On first show: RENDER: running (mount and every update) MOUNT: I appeared Every time it updates: RENDER: running (mount and every update) When it is removed: UNMOUNT: I am leaving A better way to think: Do not ask \"is this mount or update?\". Ask: \"What should be in sync with this value?\" The effect starts the sync, and the cleanup stops it. React runs them again whenever the value changes. React: useEffect and Lifecycle | Page 6",
          "codeTitle": "ComponentLifecycleMoun.jsx",
          "code": "Mount The component appears on the screen for the first time useEffect(() => { ... }, [])\nUpdate Props or state change, so it renders again useEffect(() => { ... }, [value])\nUnmount The component is removed from the screen The cleanup function of the effect\nfunction Timeline() {\n  useEffect(() => {\n    return () => {\n    };\n  }, []);\n  return <p>Hello</p>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Every component lives through three stages: Stage What it means How to handle it with useEffect console.log(\"MOUNT: I appeared\"); console.log(\"UNMOUNT: I am leaving\");...",
        "whyItMatters": "Understanding Component Lifecycle (Mount, Update, Unmount) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t6",
      "title": "8.6 Running an Effect Once",
      "readTime": "5 min read",
      "summary": "Use an empty dependency array []. The effect runs one time, after the first render. It does not run again, even when the component re-renders. console.log(\"Component...",
      "analogy": null,
      "challengeGoal": "Master Running an Effect Once and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Running an Effect Once",
          "body": "Use an empty dependency array []. The effect runs one time, after the first render. It does not run again, even when the component re-renders. console.log(\"Component appeared. Runs once.\"); Output (console): Component appeared. Runs once. A common use: load data when the page opens. fetch(\"/api/products\") <ul> <li key={p.id}>{p.name}</li> ))} Be honest with []. An empty array means \"this effect does not use any props or state\". If it does, the effect will use old values (see \"stale closures\" in the next section). In development with Strict Mode, an effect may run twice (see section 11). That is normal.",
          "codeTitle": "RunninganEffectOnce.jsx",
          "code": "function Welcome() {\n  useEffect(() => {\n  }, []);\n  return <h1>Welcome</h1>;\n}\nfunction ProductList() {\n  const [products, setProducts] = useState([]);\n  useEffect(() => {\n      .then((res) => res.json())\n      .then((data) => setProducts(data));\n  }, []);\n  return (\n      {products.map((p) => (\n    </ul>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Use an empty dependency array []. The effect runs one time, after the first render. It does not run again, even when the component re-renders. console.log(\"Component...",
        "whyItMatters": "Understanding Running an Effect Once helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t7",
      "title": "8.7 Common Mistakes",
      "readTime": "5 min read",
      "summary": "Mistake 1: Infinite loop An effect that changes state and has no dependency array loops forever: the effect changes state, React re-renders, the effect runs again, and so on....",
      "analogy": null,
      "challengeGoal": "Master Common Mistakes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "Common Mistakes",
          "body": "Mistake 1: Infinite loop An effect that changes state and has no dependency array loops forever: the effect changes state, React re-renders, the effect runs again, and so on. setCount(count + 1); // runs after EVERY render React: useEffect and Lifecycle | Page 7 Console: Warning: Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render. How to fix it: Fix When to use it Add a correct dependency array The effect should run only when something changes Move the code to an event handler The change is caused by a click or a typing Calculate the value while rendering The value can be worked out from props and state A hidden version: an object or array in the dependency array that is created inside the component is new on every render, so the effect (and its state changes) repeat forever. loadData(options); // runs on every render loadData({ page }); Mistake 2: Stale closure An effect remembers the values from the render where it was created,...",
          "codeTitle": "CommonMistakes.jsx",
          "code": "function Counter() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n  });                          // no dependency array!\n  return <p>{count}</p>;\n}\nfunction Results() {\n  const options = { page: 1 };          // NEW object on every render\n  useEffect(() => {\n  }, [options]);                        // BAD\n  // Fix: depend on a simple value instead\n  const page = 1;\n  useEffect(() => {\n  }, [page]);                           // GOOD\n}\nfunction Stale() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    const id = setInterval(() => {\n    }, 1000);\n    return () => clearInterval(id);\n  }, []);                           // created once, when count was 0\n  return <p>{count}</p>;\n}\nsetInterval(() => {\n  setCount((c) => c + 1);          // c is always the latest value\n}, 1000);\nrepeated events, and errors. Fix: always return a cleanup function (see section 4).\nfunction User({ id }) {\n  const [name, setName] = useState(null);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Mistake 1: Infinite loop An effect that changes state and has no dependency array loops forever: the effect changes state, React re-renders, the effect runs again, and so on....",
        "whyItMatters": "Understanding Common Mistakes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t8",
      "title": "8.8 Effects vs Event Handlers",
      "readTime": "5 min read",
      "summary": "Both run your code, but for a different reason. Event handler Effect (useEffect) Runs because... The user did something (click, type, submit) The component was shown, or a...",
      "analogy": null,
      "challengeGoal": "Master Effects vs Event Handlers and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "Effects vs Event Handlers",
          "body": "Both run your code, but for a different reason. Event handler Effect (useEffect) Runs because... The user did something (click, type, submit) The component was shown, or a value changed Think of it as \"When the user does X, do Y\" \"While this is on screen, keep Z in sync\" React: useEffect and Lifecycle | Page 10 Situation Use Send the form to the server when the user clicks Submit Event handler Show \"Thanks for buying!\" after the user clicks Buy Event handler Save a file when the user clicks Save Event handler Connect to a chat room while the chat page is on screen Effect Record a \"page viewed\" when the page appears Effect Start a timer while a component is shown Effect A very common beginner mistake is to use an effect to react to a click: if (submitted) { sendForm(); sendForm(); Ask yourself: \"Why does this code need to run?\" If the answer is \"because the user did something\", use an event handler. If it is \"because the component is on the screen\", use an effect.",
          "codeTitle": "EffectsvsEventHandlers.jsx",
          "code": "Where? onClick={...}, onSubmit={...} Inside useEffect\n// BAD: a state flag and an effect, just to react to a click\nconst [submitted, setSubmitted] = useState(false);\nuseEffect(() => {\n  }\n}, [submitted]);\n<button onClick={() => setSubmitted(true)}>Send</button>\n// GOOD: do it directly in the event handler\nfunction handleSubmit() {\n}\n<button onClick={handleSubmit}>Send</button>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Both run your code, but for a different reason. Event handler Effect (useEffect) Runs because... The user did something (click, type, submit) The component was shown, or a...",
        "whyItMatters": "Understanding Effects vs Event Handlers helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t9",
      "title": "8.9 You Might Not Need an Effect",
      "readTime": "5 min read",
      "summary": "An effect is an escape hatch: a way to step outside React. Many beginners use effects when they are not needed. This makes code slower and harder to read. Case 1: Values you...",
      "analogy": null,
      "challengeGoal": "Master You Might Not Need an Effect and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "You Might Not Need an Effect",
          "body": "An effect is an escape hatch: a way to step outside React. Many beginners use effects when they are not needed. This makes code slower and harder to read. Case 1: Values you can calculate while rendering Do not copy values into state with an effect. Just calculate them. React: useEffect and Lifecycle | Page 11 console.log(\"render\"); setFull(first + \" \" + last); console.log(\"render\"); Console (when the component first appears): BAD version: render render (runs twice, and shows an empty name first) GOOD version: render (runs once, correct from the start) Other cases Instead of an effect for... Do this A slow calculation from props or state useMemo (or just calculate it, if it is fast) Resetting state when a prop changes Give the component a key: <Profile key={userId} /> Reacting to a click, typing or submit An event handler Sharing logic between components A custom hook, or a plain function Fetching data in a real app A data library like TanStack Query or SWR, or your framework's data tools. They handle caching and race conditions for you When you DO need an effect: syncing with...",
          "codeTitle": "YouMightNotNeedanEffec.jsx",
          "code": "// BAD: extra state + extra effect = an extra render\nfunction Profile() {\n  const [first, setFirst] = useState(\"Riya\");\n  const [last, setLast] = useState(\"Shah\");\n  const [full, setFull] = useState(\"\");\n  useEffect(() => {\n  }, [first, last]);\n  return <p>{full}</p>;\n}\n// GOOD: calculate it during render\nfunction Profile() {\n  const [first, setFirst] = useState(\"Riya\");\n  const [last, setLast] = useState(\"Shah\");\n  const full = first + \" \" + last;\n  return <p>{full}</p>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "An effect is an escape hatch: a way to step outside React. Many beginners use effects when they are not needed. This makes code slower and harder to read. Case 1: Values you...",
        "whyItMatters": "Understanding You Might Not Need an Effect helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t10",
      "title": "8.10 useLayoutEffect",
      "readTime": "5 min read",
      "summary": "useLayoutEffect is almost the same as useEffect. The only difference is when it runs. useEffect useLayoutEffect Runs... After the screen is painted After the DOM is updated,...",
      "analogy": null,
      "challengeGoal": "Master useLayoutEffect and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-10",
          "heading": "useLayoutEffect",
          "body": "useLayoutEffect is almost the same as useEffect. The only difference is when it runs. useEffect useLayoutEffect Runs... After the screen is painted After the DOM is updated, but before the screen is painted Blocks the screen? No Yes (the browser waits for it) Use it for Almost everything (data, timers, listeners) Measuring the DOM, then changing something before the user sees it, to avoid a flicker Default choice? Yes Only when you really need it console.log(\"render\"); console.log(\"layout effect\"); console.log(\"effect\"); Output (console): render layout effect <- before the browser paints effect <- after the browser paints When is it useful? For example, a tooltip that needs to know its own height before it is placed. With useEffect the user may see the tooltip jump from the wrong place to the right place. With useLayoutEffect the fix happens before the first paint. setHeight(ref.current.getBoundingClientRect().height); // measure Output (on screen): Hello world (height: 24px) (the number is the real measured height) Tip: Start with useEffect. Switch to useLayoutEffect only if you...",
          "codeTitle": "useLayoutEffect.jsx",
          "code": "function Demo() {\n  useLayoutEffect(() => {\n  });\n  useEffect(() => {\n  });\n  return <p>Hi</p>;\n}\nimport { useLayoutEffect, useRef, useState } from \"react\";\nfunction Box({ children }) {\n  const ref = useRef(null);\n  const [height, setHeight] = useState(0);\n  useLayoutEffect(() => {\n  }, []);\n  return <div ref={ref}>{children} (height: {height}px)</div>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "useLayoutEffect is almost the same as useEffect. The only difference is when it runs. useEffect useLayoutEffect Runs... After the screen is painted After the DOM is updated,...",
        "whyItMatters": "Understanding useLayoutEffect helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m8-t11",
      "title": "8.11 Strict Mode Double Rendering",
      "readTime": "5 min read",
      "summary": "<StrictMode> is a helper component. It is usually already in your main.jsx (for example in Vite projects). It works only in development. In the production build, it does...",
      "analogy": null,
      "challengeGoal": "Master Strict Mode Double Rendering and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-11",
          "heading": "Strict Mode Double Rendering",
          "body": "<StrictMode> is a helper component. It is usually already in your main.jsx (for example in Vite projects). It works only in development. In the production build, it does nothing. createRoot(document.getElementById(\"root\")).render( <StrictMode> <App /> In development, Strict Mode does two extra things to find bugs: What it does Why Renders every component twice To check that your rendering is pure (no side effects in the body) Runs every effect an extra time: effect, cleanup, effect To check that your cleanup really undoes your effect console.log(\"render\"); console.log(\"effect\"); Output (console): In development, with Strict Mode: render render <- rendered twice effect cleanup <- React pretends the component left... effect <- ...and came back When the component is removed: cleanup Does it show a bug? Look at the window listener from section 4. With a good cleanup, there is still only one active listener at the end: Strict Mode: mount Listener added Listener removed With cleanup (correct) 2 times 1 time (1 stays active) Without cleanup (bug) 2 times 0 times (2 stay active:...",
          "codeTitle": "StrictModeDoubleRender.jsx",
          "code": "import { StrictMode } from \"react\";\nimport { createRoot } from \"react-dom/client\";\n  </StrictMode>\n);\nfunction Strict() {\n  useEffect(() => {\n    return () => console.log(\"cleanup\");\n  }, []);\n  return <p>Hi</p>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "<StrictMode> is a helper component. It is usually already in your main.jsx (for example in Vite projects). It works only in development. In the production build, it does...",
        "whyItMatters": "Understanding Strict Mode Double Rendering helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m8-q1",
      "type": "Predict Output",
      "difficulty": "Medium",
      "prompt": "When does the cleanup function of `useEffect(fn, [])` run?",
      "options": [
        "Before mount",
        "On every click",
        "On component unmount (and Strict Mode dev check)",
        "Never"
      ],
      "correctIndex": 2,
      "hint": "Empty [] ties cleanup to unmount.",
      "answer": "When the component unmounts (plus Strict Mode dev double-invocation check)."
    }
  ],
  "interviewQs": [
    {
      "id": "m8-iq1",
      "q": "Why does Strict Mode run useEffect twice in development?",
      "a": "To catch missing cleanup functions (leaked intervals, listeners, or race conditions) early."
    }
  ],
  "miniProjects": [
    {
      "id": "m8-proj1",
      "title": "Stopwatch, Window Size & User Viewer",
      "difficulty": "Intermediate",
      "description": "Three hands-on useEffect apps testing intervals, resize listener cleanup, and race-condition ignore flags.",
      "steps": [
        "Build Stopwatch with clearInterval cleanup",
        "Build Window Size tracker with removeEventListener",
        "Build User Viewer with ignore flag"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "useEffect(fn, [])",
      "note": "Runs once on mount"
    },
    {
      "item": "return () => clearInterval(id)",
      "note": "Cleanup prevents leaks"
    },
    {
      "item": "let ignore = false",
      "note": "Prevents fetch race conditions"
    }
  ]
};
