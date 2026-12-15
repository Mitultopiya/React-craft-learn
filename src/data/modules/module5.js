// Module 5 course content with topic-specific learning guides.
export const module5 = {
  "id": "m5",
  "number": 5,
  "shortTitle": "Conditional Rendering",
  "title": "Module 5: Conditional Rendering in React",
  "level": "Beginner",
  "sourcePdf": "5.pdf",
  "topics": [
    {
      "id": "m5-t1",
      "title": "5.1 if / else Rendering",
      "readTime": "3 min read",
      "summary": "Use a normal if / else before the return. Decide what to show, then return it. CODE if (isLoggedIn) { <Greeting isLoggedIn={true} /> OUTPUT The page shows: Welcome back! (If...",
      "analogy": {
        "title": "The Security Guard Analogy (Early Return)",
        "text": "Place early `if` checks at the top of your component like a security guard: if loading -> return Spinner; if empty -> return EmptyState; else render the main UI."
      },
      "challengeGoal": "Master if / else Rendering and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Conditional Rendering",
        "fileName": "Notifications.jsx",
        "demoType": "conditional-states",
        "starterCode": "function Greeting({ isLoggedIn }) {\n  return (\n  );\n}"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "if / else Rendering",
          "body": "Use a normal if / else before the return. Decide what to show, then return it. CODE if (isLoggedIn) { <Greeting isLoggedIn={true} /> OUTPUT The page shows: Welcome back! (If isLoggedIn is false, it shows Please log in.) TIP You cannot write if inside JSX curly braces. It only allows expressions, so use an if before the return, or use a ternary or && (next sections).",
          "codeTitle": "ifelseRendering.jsx",
          "code": "function Greeting({ isLoggedIn }) {\n    return <h1>Welcome back!</h1>;\n  } else {\n    return <h1>Please log in.</h1>;\n  }\n}\n// Usage"
        }
      ],
      "commonMistake": {
        "title": "Printing a stray '0' with Logical &&",
        "brokenCode": "{count && <Badge count={count} />} // Prints 0 when count is 0!",
        "fixedCode": "{count > 0 && <Badge count={count} />} // Cleanly hidden when 0!"
      },
      "learningGuide": {
        "overview": "Use a normal if / else before the return. Decide what to show, then return it. CODE if (isLoggedIn) { <Greeting isLoggedIn={true} /> OUTPUT The page shows: Welcome back! (If...",
        "whyItMatters": "Understanding if / else Rendering helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t2",
      "title": "5.2 Ternary Operator",
      "readTime": "5 min read",
      "summary": "The ternary operator is a short if / else that you can use inside JSX. CODE condition ? showThisIfTrue : showThisIfFalse CODE <h1>{isLoggedIn ? \"Welcome back!\" : \"Please log...",
      "analogy": null,
      "challengeGoal": "Master Ternary Operator and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Ternary Operator",
          "body": "The ternary operator is a short if / else that you can use inside JSX. CODE condition ? showThisIfTrue : showThisIfFalse CODE <h1>{isLoggedIn ? \"Welcome back!\" : \"Please log in.\"}</h1> OUTPUT isLoggedIn is true: shows Welcome back! isLoggedIn is false: shows Please log in. React Conditional Rendering - Beginner Guide Page 3 Ternary with whole components: CODE {isLoggedIn ? <Dashboard /> : <LoginForm />} Read it like a sentence: \"Is the user logged in? Yes: Dashboard. No: LoginForm.\" TIP Use a ternary when you have two choices. Avoid putting a ternary inside another ternary because it becomes hard to read.",
          "codeTitle": "TernaryOperator.jsx",
          "code": "function Greeting({ isLoggedIn }) {\n  return (\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "The ternary operator is a short if / else that you can use inside JSX. CODE condition ? showThisIfTrue : showThisIfFalse CODE <h1>{isLoggedIn ? \"Welcome back!\" : \"Please log...",
        "whyItMatters": "Understanding Ternary Operator helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t3",
      "title": "5.3 Logical && Operator",
      "readTime": "5 min read",
      "summary": "Use && when you want to show something only if a condition is true, and show nothing otherwise. CODE condition && <ShowThis /> CODE <h2>Inbox</h2> {unreadCount > 0 && <p>You...",
      "analogy": null,
      "challengeGoal": "Master Logical && Operator and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Logical && Operator",
          "body": "Use && when you want to show something only if a condition is true, and show nothing otherwise. CODE condition && <ShowThis /> CODE <h2>Inbox</h2> {unreadCount > 0 && <p>You have {unreadCount} new messages.</p>} OUTPUT unreadCount = 5 -> Inbox You have 5 new messages. unreadCount = 0 -> Inbox (nothing else shown) IMPORTANT Careful with numbers! {count && <p>Hi</p>} when count is 0 will show the number 0 on the screen. Always make a true/false check instead: {count > 0 && <p>Hi</p>}. Use this When if / else Bigger logic, before the return Ternary ? : Two choices inside JSX && Show something or show nothing",
          "codeTitle": "LogicalOperator.jsx",
          "code": "function Inbox({ unreadCount }) {\n  return (\n    <div>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Use && when you want to show something only if a condition is true, and show nothing otherwise. CODE condition && <ShowThis /> CODE <h2>Inbox</h2> {unreadCount > 0 && <p>You...",
        "whyItMatters": "Understanding Logical && Operator helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t4",
      "title": "5.4 Early Return",
      "readTime": "5 min read",
      "summary": "Early return means: check the special case first and return right away. The rest of the code does not run. It keeps your code clean and avoids deep nesting. React Conditional...",
      "analogy": null,
      "challengeGoal": "Master Early Return and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Early Return",
          "body": "Early return means: check the special case first and return right away. The rest of the code does not run. It keeps your code clean and avoids deep nesting. React Conditional Rendering - Beginner Guide Page 4 CODE if (!user) { <h2>{user.name}</h2> <p>{user.email}</p> OUTPUT user = null -> No user found. user = {name:\"Ravi\", email:\"r@x.com\"} -> Ravi r@x.com TIP Think of it as a security guard at the door: if you do not meet the condition, you are sent back immediately.",
          "codeTitle": "EarlyReturn.jsx",
          "code": "function Profile({ user }) {\n    return <p>No user found.</p>;   // stop here\n  }\n  return (\n    <div>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Early return means: check the special case first and return right away. The rest of the code does not run. It keeps your code clean and avoids deep nesting. React Conditional...",
        "whyItMatters": "Understanding Early Return helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t5",
      "title": "5.5 Rendering null",
      "readTime": "3 min read",
      "summary": "If a component returns null, React shows nothing for it. The component still exists, but it draws nothing on the page. CODE if (!show) { return null; <Banner show={false} />...",
      "analogy": null,
      "challengeGoal": "Master Rendering null and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Rendering null",
          "body": "If a component returns null, React shows nothing for it. The component still exists, but it draws nothing on the page. CODE if (!show) { return null; <Banner show={false} /> OUTPUT Nothing appears on the page. With show={true}, the banner appears. These values also render nothing in JSX: null, undefined, true, false.",
          "codeTitle": "Renderingnull.jsx",
          "code": "function Banner({ show }) {\n  }\n  return <div className=\"banner\">Big Sale Today!</div>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "If a component returns null, React shows nothing for it. The component still exists, but it draws nothing on the page. CODE if (!show) { return null; <Banner show={false} />...",
        "whyItMatters": "Understanding Rendering null helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t6",
      "title": "5.6 Show / Hide Toggle",
      "readTime": "5 min read",
      "summary": "Combine state (useState) with conditional rendering. A button flips a true/false value, and the UI follows. React Conditional Rendering - Beginner Guide Page 5 CODE {show ?...",
      "analogy": null,
      "challengeGoal": "Master Show / Hide Toggle and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Show / Hide Toggle",
          "body": "Combine state (useState) with conditional rendering. A button flips a true/false value, and the UI follows. React Conditional Rendering - Beginner Guide Page 5 CODE {show ? \"Hide\" : \"Show\"} Details {show && <p>Here are the secret details!</p>} OUTPUT At start: [ Show Details ] After 1 click: [ Hide Details ] Here are the secret details! After 2 clicks: [ Show Details ] How it works: !show means \"the opposite of show\". If show is false, it becomes true. If true, it becomes false.",
          "codeTitle": "ShowHideToggle.jsx",
          "code": "import { useState } from \"react\";\nfunction App() {\n  const [show, setShow] = useState(false);\n  return (\n    <div>\n      <button onClick={() => setShow(!show)}>\n      </button>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Combine state (useState) with conditional rendering. A button flips a true/false value, and the UI follows. React Conditional Rendering - Beginner Guide Page 5 CODE {show ?...",
        "whyItMatters": "Understanding Show / Hide Toggle helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m5-t7",
      "title": "5.7 Loading and Empty States",
      "readTime": "5 min read",
      "summary": "When you fetch data, there are usually three situations. Good apps handle all of them:  Loading: data is still coming.  Empty: data came, but the list has nothing. ...",
      "analogy": null,
      "challengeGoal": "Master Loading and Empty States and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "Loading and Empty States",
          "body": "When you fetch data, there are usually three situations. Good apps handle all of them:  Loading: data is still coming.  Empty: data came, but the list has nothing.  Success: data came and has items. CODE if (loading) { if (todos.length === 0) { <ul> OUTPUT loading = true -> Loading... loading = false, todos = [] -> No tasks yet. Add one! todos = [\"Study\",\"Cook\"] -> * Study React Conditional Rendering - Beginner Guide Page 6 Notice the early returns: we check loading first, then empty, then show the real list. Quick Summary  if / else: use before the return.  Ternary (? :): two choices inside JSX.  &&: show something or nothing. Beware of 0.  Early return: handle special cases first.  null: render nothing.  Toggle: useState + button + condition.  Loading / Empty / Success: handle all three states.",
          "codeTitle": "LoadingandEmptyStates.jsx",
          "code": "function TodoList({ loading, todos }) {\n    return <p>Loading...</p>;\n  }\n    return <p>No tasks yet. Add one!</p>;\n  }\n  return (\n      {todos.map((t) => <li key={t}>{t}</li>)}\n    </ul>\n  );\n}\n                               * Cook"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "When you fetch data, there are usually three situations. Good apps handle all of them:  Loading: data is still coming.  Empty: data came, but the list has nothing. ...",
        "whyItMatters": "Understanding Loading and Empty States helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m5-q1",
      "type": "Predict Output",
      "difficulty": "Medium",
      "prompt": "If `count = 0`, what does `<div>{count && <p>New</p>}</div>` render?",
      "options": [
        "Nothing",
        "0",
        "false",
        "New"
      ],
      "correctIndex": 1,
      "hint": "JS evaluates `0 && ...` to 0, and React renders numbers!",
      "answer": "0 — Always convert the left side to a boolean (`count > 0 && ...`)."
    }
  ],
  "interviewQs": [
    {
      "id": "m5-iq1",
      "q": "Why does `0 && <Comp />` render 0 in React?",
      "a": "React skips false/null/undefined, but it renders the number 0 as text."
    }
  ],
  "miniProjects": [
    {
      "id": "m5-proj1",
      "title": "Multi-State Dashboard Switcher",
      "difficulty": "Beginner",
      "description": "Switch smoothly between Loading, Empty, Error, and Success UI with Show/Hide toggle.",
      "steps": [
        "Use Early Return for loading & error",
        "Use count > 0 && ... for badges",
        "Add Show/Hide toggle via !show"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "if (loading) return <Spinner />",
      "note": "Early return"
    },
    {
      "item": "cond ? <A /> : <B />",
      "note": "Ternary for two branches"
    },
    {
      "item": "count > 0 && <Badge />",
      "note": "Safe boolean &&"
    }
  ]
};
