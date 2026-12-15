// Module 1 course content with topic-specific learning guides.
export const module1 = {
  "id": "m1",
  "number": 1,
  "shortTitle": "JSX Fundamentals",
  "title": "Module 1: JSX Fundamentals",
  "level": "Beginner",
  "sourcePdf": "1.pdf",
  "topics": [
    {
      "id": "m1-t1",
      "title": "1.1 Introduction to JSX",
      "readTime": "3 min read",
      "summary": "JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows developers to write HTML-like markup directly inside JavaScript. JSX is commonly used to...",
      "analogy": {
        "title": "JSX is Dressed-Up JavaScript",
        "text": "JSX looks like HTML, but Babel compiles every tag into React.createElement(). That is why class becomes className, for becomes htmlFor, and every tag must be closed."
      },
      "challengeGoal": "Master Introduction to JSX and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: JSX Fundamentals",
        "fileName": "StudentCard.jsx",
        "demoType": "jsx-card",
        "starterCode": "// Practice What happens to JSX before it reaches the browser? here!\nexport default function Demo() {\n  return <h3>What happens to JSX before it reaches the browser?</h3>;\n}"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "Introduction to JSX",
          "body": "JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows developers to write HTML-like markup directly inside JavaScript. JSX is commonly used to describe the user interface of React components. JSX makes React code easier to read because the structure of the UI is written in a form that looks familiar to HTML.",
          "codeTitle": "IntroductiontoJSX.jsx",
          "code": "// Without JSX\nconst element = React.createElement(\"h1\", null, \"Hello React\");\n// With JSX\nconst element = <h1>Hello React</h1>;"
        }
      ],
      "commonMistake": {
        "title": "Returning sibling elements without a Fragment",
        "brokenCode": "return (\n  <h1>Title</h1>\n  <p>Subtitle</p> // SyntaxError!\n);",
        "fixedCode": "return (\n  <>\n    <h1>Title</h1>\n    <p>Subtitle</p>\n  </>\n);"
      },
      "learningGuide": {
        "overview": "JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows developers to write HTML-like markup directly inside JavaScript. JSX is commonly used to...",
        "whyItMatters": "Understanding Introduction to JSX helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t2",
      "title": "1.2 What is JSX?",
      "readTime": "3 min read",
      "summary": "JSX is not HTML and it is not a separate programming language. It is syntax that is transformed into JavaScript before the browser executes the application. In this example,...",
      "analogy": null,
      "challengeGoal": "Master What is JSX? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "What is JSX?",
          "body": "JSX is not HTML and it is not a separate programming language. It is syntax that is transformed into JavaScript before the browser executes the application. In this example, <h1> is JSX markup and {name} embeds a JavaScript expression.",
          "codeTitle": "WhatisJSX.jsx",
          "code": "const name = \"Mitul\";\nconst element = <h1>Hello {name}</h1>;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX is not HTML and it is not a separate programming language. It is syntax that is transformed into JavaScript before the browser executes the application. In this example,...",
        "whyItMatters": "Understanding What is JSX? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t3",
      "title": "1.3 Why Do We Use JSX?",
      "readTime": "3 min read",
      "summary": "JSX provides a readable way to describe UI, allows JavaScript values to be embedded directly into markup, and makes React components easier to build and maintain....",
      "analogy": null,
      "challengeGoal": "Master Why Do We Use JSX? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Why Do We Use JSX?",
          "body": "JSX provides a readable way to describe UI, allows JavaScript values to be embedded directly into markup, and makes React components easier to build and maintain. <h1>Welcome</h1> <p>Learn React with JSX</p>",
          "codeTitle": "WhyDoWeUseJSX.jsx",
          "code": "function Welcome() {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX provides a readable way to describe UI, allows JavaScript values to be embedded directly into markup, and makes React components easier to build and maintain....",
        "whyItMatters": "Understanding Why Do We Use JSX? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t4",
      "title": "1.4 JSX vs HTML",
      "readTime": "3 min read",
      "summary": "JSX looks similar to HTML, but it follows JavaScript and React conventions. Common differences include className instead of class, camelCase event names, and self-closing...",
      "analogy": null,
      "challengeGoal": "Master JSX vs HTML and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "JSX vs HTML",
          "body": "JSX looks similar to HTML, but it follows JavaScript and React conventions. Common differences include className instead of class, camelCase event names, and self-closing tags. HTML JSX class className for htmlFor onclick onClick tabindex tabIndex readonly readOnly Multiple sibling roots Use one root or a Fragment React Learning Module — JSX Fundamentals Page 4",
          "codeTitle": "JSXvsHTML.jsx",
          "code": "// HTML\n<div class=\"container\">Hello</div>\n// JSX\n<div className=\"container\">Hello</div>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX looks similar to HTML, but it follows JavaScript and React conventions. Common differences include className instead of class, camelCase event names, and self-closing...",
        "whyItMatters": "Understanding JSX vs HTML helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t5",
      "title": "1.5 Embedding JavaScript Expressions with {}",
      "readTime": "3 min read",
      "summary": "JavaScript expressions can be placed inside curly braces {}. This is one of the most important JSX features. <h1>Hello {name}</h1> <p>Age: {age}</p> <p>Total: {10 + 20}</p>...",
      "analogy": null,
      "challengeGoal": "Master Embedding JavaScript Expressions with {} and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Embedding JavaScript Expressions with {}",
          "body": "JavaScript expressions can be placed inside curly braces {}. This is one of the most important JSX features. <h1>Hello {name}</h1> <p>Age: {age}</p> <p>Total: {10 + 20}</p> <p>{name.toUpperCase()}</p> JavaScript expressions. JavaScript statements such as a standalone if statement cannot be placed directly inside JSX braces.",
          "codeTitle": "EmbeddingJavaScriptExp.jsx",
          "code": "const name = \"Mitul\";\nconst age = 25;\nExpressions can include variables, arithmetic, property access, function calls, ternary expressions, and other valid"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JavaScript expressions can be placed inside curly braces {}. This is one of the most important JSX features. <h1>Hello {name}</h1> <p>Age: {age}</p> <p>Total: {10 + 20}</p>...",
        "whyItMatters": "Understanding Embedding JavaScript Expressions with {} helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t6",
      "title": "1.6 JSX Rule: One Root Element",
      "readTime": "3 min read",
      "summary": "A JSX expression returned by a component must have one root element. <h1>Hello</h1> <p>Welcome</p> <h1>Hello</h1> <p>Welcome</p>",
      "analogy": null,
      "challengeGoal": "Master JSX Rule: One Root Element and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "JSX Rule: One Root Element",
          "body": "A JSX expression returned by a component must have one root element. <h1>Hello</h1> <p>Welcome</p> <h1>Hello</h1> <p>Welcome</p>",
          "codeTitle": "JSXRuleOneRootElement.jsx",
          "code": "// Incorrect\nreturn (\n);\n// Correct\nreturn (\n<div>\n</div>\n);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A JSX expression returned by a component must have one root element. <h1>Hello</h1> <p>Welcome</p> <h1>Hello</h1> <p>Welcome</p>",
        "whyItMatters": "Understanding JSX Rule: One Root Element helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t7",
      "title": "1.7 React Fragments",
      "readTime": "3 min read",
      "summary": "A Fragment lets you group multiple JSX elements without adding an unnecessary element to the DOM. <> <h1>Hello</h1> <p>Welcome</p> <React.Fragment> <h1>Hello</h1>...",
      "analogy": null,
      "challengeGoal": "Master React Fragments and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "React Fragments",
          "body": "A Fragment lets you group multiple JSX elements without adding an unnecessary element to the DOM. <> <h1>Hello</h1> <p>Welcome</p> <React.Fragment> <h1>Hello</h1> <p>Welcome</p> The short syntax <>...</> is commonly used.",
          "codeTitle": "ReactFragments.jsx",
          "code": "// Short syntax\n</>\n// Explicit syntax\n</React.Fragment>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A Fragment lets you group multiple JSX elements without adding an unnecessary element to the DOM. <> <h1>Hello</h1> <p>Welcome</p> <React.Fragment> <h1>Hello</h1>...",
        "whyItMatters": "Understanding React Fragments helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t8",
      "title": "1.8 JSX Closing Tags",
      "readTime": "3 min read",
      "summary": "JSX requires elements to be properly closed. Elements with no children use a self-closing tag. <h1>Hello</h1> <img src=\"profile.jpg\" alt=\"Profile\" /> React Learning Module —...",
      "analogy": null,
      "challengeGoal": "Master JSX Closing Tags and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "JSX Closing Tags",
          "body": "JSX requires elements to be properly closed. Elements with no children use a self-closing tag. <h1>Hello</h1> <img src=\"profile.jpg\" alt=\"Profile\" /> React Learning Module — JSX Fundamentals Page 5 <br /> <hr />",
          "codeTitle": "JSXClosingTags.jsx",
          "code": "// Normal element\n// Self-closing elements\n<input type=\"text\" />"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX requires elements to be properly closed. Elements with no children use a self-closing tag. <h1>Hello</h1> <img src=\"profile.jpg\" alt=\"Profile\" /> React Learning Module —...",
        "whyItMatters": "Understanding JSX Closing Tags helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t9",
      "title": "1.9 className Instead of class",
      "readTime": "3 min read",
      "summary": "In JSX, use className to assign a CSS class.",
      "analogy": null,
      "challengeGoal": "Master className Instead of class and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "className Instead of class",
          "body": "In JSX, use className to assign a CSS class.",
          "codeTitle": "classNameInsteadofclas.jsx",
          "code": "function App() {\nreturn (\n<div className=\"container\">\n<h1 className=\"title\">Hello React</h1>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "In JSX, use className to assign a CSS class.",
        "whyItMatters": "Understanding className Instead of class helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t10",
      "title": "1.10 CamelCase Attributes",
      "readTime": "3 min read",
      "summary": "Many JSX attributes use camelCase because JSX follows JavaScript property naming conventions. Common examples include onClick, onChange, onMouseEnter, tabIndex, readOnly, and...",
      "analogy": null,
      "challengeGoal": "Master CamelCase Attributes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-10",
          "heading": "CamelCase Attributes",
          "body": "Many JSX attributes use camelCase because JSX follows JavaScript property naming conventions. Common examples include onClick, onChange, onMouseEnter, tabIndex, readOnly, and autoFocus.",
          "codeTitle": "CamelCaseAttributes.jsx",
          "code": "<button onClick={handleClick}>Click</button>\n<input readOnly />\n<div tabIndex={0}>Content</div>\n<input autoFocus />"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Many JSX attributes use camelCase because JSX follows JavaScript property naming conventions. Common examples include onClick, onChange, onMouseEnter, tabIndex, readOnly, and...",
        "whyItMatters": "Understanding CamelCase Attributes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t11",
      "title": "1.11 Comments in JSX",
      "readTime": "3 min read",
      "summary": "JSX comments use JavaScript comment syntax inside curly braces. {/* This is a JSX comment */} {/* This is a multi-line JSX comment HTML comment syntax such as <!-- comment...",
      "analogy": null,
      "challengeGoal": "Master Comments in JSX and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-11",
          "heading": "Comments in JSX",
          "body": "JSX comments use JavaScript comment syntax inside curly braces. {/* This is a JSX comment */} {/* This is a multi-line JSX comment HTML comment syntax such as <!-- comment --> should not be used inside JSX.",
          "codeTitle": "CommentsinJSX.jsx",
          "code": "*/}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX comments use JavaScript comment syntax inside curly braces. {/* This is a JSX comment */} {/* This is a multi-line JSX comment HTML comment syntax such as <!-- comment...",
        "whyItMatters": "Understanding Comments in JSX helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t12",
      "title": "1.12 Inline Styles in JSX",
      "readTime": "5 min read",
      "summary": "The JSX style attribute receives a JavaScript object rather than a CSS string. Hello The first pair of braces enters a JavaScript expression. The second pair creates the...",
      "analogy": null,
      "challengeGoal": "Master Inline Styles in JSX and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-12",
          "heading": "Inline Styles in JSX",
          "body": "The JSX style attribute receives a JavaScript object rather than a CSS string. Hello The first pair of braces enters a JavaScript expression. The second pair creates the JavaScript style object. color: \"blue\", backgroundColor: \"lightgray\", fontSize: \"30px\", padding: \"20px\", textAlign: \"center\" <h1 style={headingStyle}>Hello React</h1> CSS property names become camelCase in JavaScript style objects: background-color → backgroundColor, font-size → fontSize, margin-top → marginTop. React Learning Module — JSX Fundamentals Page 6",
          "codeTitle": "InlineStylesinJSX.jsx",
          "code": "// Correct\n<h1 style={{ color: \"red\", fontSize: \"30px\" }}>\n</h1>\nconst headingStyle = {\n};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "The JSX style attribute receives a JavaScript object rather than a CSS string. Hello The first pair of braces enters a JavaScript expression. The second pair creates the...",
        "whyItMatters": "Understanding Inline Styles in JSX helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t13",
      "title": "1.13 JavaScript Values in JSX Attributes",
      "readTime": "3 min read",
      "summary": "String attributes can be written directly, while JavaScript values are commonly placed inside braces. <img src={imageUrl} alt=\"Profile\" /> Using disabled by itself is...",
      "analogy": null,
      "challengeGoal": "Master JavaScript Values in JSX Attributes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-13",
          "heading": "JavaScript Values in JSX Attributes",
          "body": "String attributes can be written directly, while JavaScript values are commonly placed inside braces. <img src={imageUrl} alt=\"Profile\" /> Using disabled by itself is equivalent to passing true for that boolean attribute.",
          "codeTitle": "JavaScriptValuesinJSXA.jsx",
          "code": "const imageUrl = \"profile.jpg\";\nconst isDisabled = true;\n<button disabled={isDisabled}>Submit</button>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "String attributes can be written directly, while JavaScript values are commonly placed inside braces. <img src={imageUrl} alt=\"Profile\" /> Using disabled by itself is...",
        "whyItMatters": "Understanding JavaScript Values in JSX Attributes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t14",
      "title": "1.14 JSX with Objects and Arrays",
      "readTime": "3 min read",
      "summary": "JavaScript objects and arrays can be used to provide data to JSX. name: \"Mitul\", age: 25, city: \"Ahmedabad\" <h1>{user.name}</h1> <p>{user.age}</p> <p>{user.city}</p>...",
      "analogy": null,
      "challengeGoal": "Master JSX with Objects and Arrays and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-14",
          "heading": "JSX with Objects and Arrays",
          "body": "JavaScript objects and arrays can be used to provide data to JSX. name: \"Mitul\", age: 25, city: \"Ahmedabad\" <h1>{user.name}</h1> <p>{user.age}</p> <p>{user.city}</p> <p>{skills[0]}</p> <p>{skills[1]}</p> <p>{skills[2]}</p>",
          "codeTitle": "JSXwithObjectsandArray.jsx",
          "code": "const user = {\n};\nconst skills = [\"HTML\", \"CSS\", \"JavaScript\"];"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JavaScript objects and arrays can be used to provide data to JSX. name: \"Mitul\", age: 25, city: \"Ahmedabad\" <h1>{user.name}</h1> <p>{user.age}</p> <p>{user.city}</p>...",
        "whyItMatters": "Understanding JSX with Objects and Arrays helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t15",
      "title": "1.15 Conditional JSX",
      "readTime": "3 min read",
      "summary": "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND. <h1> {isLoggedIn ? \"Welcome Back\" : \"Please Login\"}",
      "analogy": null,
      "challengeGoal": "Master Conditional JSX and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-15",
          "heading": "Conditional JSX",
          "body": "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND. <h1> {isLoggedIn ? \"Welcome Back\" : \"Please Login\"}",
          "codeTitle": "ConditionalJSX.jsx",
          "code": "const isLoggedIn = true;\n</h1>\nconst isAdmin = true;\n{isAdmin && <button>Admin Panel</button>}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "JSX can display different content using JavaScript expressions such as the ternary operator and logical AND. <h1> {isLoggedIn ? \"Welcome Back\" : \"Please Login\"}",
        "whyItMatters": "Understanding Conditional JSX helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t16",
      "title": "1.16 How JSX Compiles to JavaScript",
      "readTime": "5 min read",
      "summary": "Browsers do not execute JSX directly. React tooling transforms JSX into JavaScript. Historically, JSX has commonly been explained using React.createElement(). Modern React...",
      "analogy": null,
      "challengeGoal": "Master How JSX Compiles to JavaScript and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-16",
          "heading": "How JSX Compiles to JavaScript",
          "body": "Browsers do not execute JSX directly. React tooling transforms JSX into JavaScript. Historically, JSX has commonly been explained using React.createElement(). Modern React projects may use the automatic JSX runtime, but the underlying idea is the same: JSX becomes JavaScript that creates React elements. \"h1\", null, \"Hello\" React Learning Module — JSX Fundamentals Page 7 <h1>Hello React</h1> <p>Learn JSX</p> \"div\", { className: \"container\" }, React.createElement(\"h1\", null, \"Hello React\"), React.createElement(\"p\", null, \"Learn JSX\") Basic flow: JSX → JSX transformation → JavaScript → React elements → React rendering → Browser UI.",
          "codeTitle": "HowJSXCompilestoJavaSc.jsx",
          "code": "// JSX\nconst element = <h1>Hello</h1>;\n// Conceptually similar older transformation\nconst element = React.createElement(\n);\n// JSX\nconst element = (\n<div className=\"container\">\n</div>\n);\n// Conceptual React.createElement form\nconst element = React.createElement(\n);"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Browsers do not execute JSX directly. React tooling transforms JSX into JavaScript. Historically, JSX has commonly been explained using React.createElement(). Modern React...",
        "whyItMatters": "Understanding How JSX Compiles to JavaScript helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m1-t17",
      "title": "1.17 Common JSX Mistakes",
      "readTime": "5 min read",
      "summary": "1. Using class: Use className instead. 2. Forgetting to close an element: Self-close elements such as img, input, br, and hr. <img src=\"image.jpg\"> <img src=\"image.jpg\" /> 3....",
      "analogy": null,
      "challengeGoal": "Master Common JSX Mistakes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-17",
          "heading": "Common JSX Mistakes",
          "body": "1. Using class: Use className instead. 2. Forgetting to close an element: Self-close elements such as img, input, br, and hr. <img src=\"image.jpg\"> <img src=\"image.jpg\" /> 3. Multiple root elements: Wrap them in a parent element or Fragment. 4. Incorrect comments: Use {/* comment */}. 5. Incorrect inline style: Use a JavaScript object with camelCase CSS property names. <h1 style=\"color: red;\">Hello</h1> React Learning Module — JSX Fundamentals Page 8",
          "codeTitle": "CommonJSXMistakes.jsx",
          "code": "// Wrong\n<div class=\"container\"></div>\n// Correct\n<div className=\"container\"></div>\n// Wrong\n// Correct\n// Wrong\n// Correct\n<h1 style={{ color: \"red\" }}>Hello</h1>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "1. Using class: Use className instead. 2. Forgetting to close an element: Self-close elements such as img, input, br, and hr. <img src=\"image.jpg\"> <img src=\"image.jpg\" /> 3....",
        "whyItMatters": "Understanding Common JSX Mistakes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m1-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "Which inline style syntax is valid in React JSX?",
      "options": [
        "style=\"color: red\"",
        "style={{ color: \"red\", fontSize: \"16px\" }}",
        "style={color: \"red\"}",
        "styles={{ color: red }}"
      ],
      "correctIndex": 1,
      "hint": "Outer {} enters JS mode; inner {} is a JS object with camelCase keys.",
      "answer": "style={{ color: \"red\", fontSize: \"16px\" }}"
    },
    {
      "id": "m1-q2",
      "type": "Fix the Bug",
      "difficulty": "Easy",
      "prompt": "Fix `<label for=\"name\" class=\"lbl\">Name</label>` for React JSX.",
      "hint": "Replace reserved JS words `for` and `class`.",
      "answer": "<label htmlFor=\"name\" className=\"lbl\">Name</label>"
    }
  ],
  "interviewQs": [
    {
      "id": "m1-iq1",
      "q": "What does JSX compile to?",
      "a": "JSX compiles to React.createElement() / jsx() calls that return plain JavaScript objects describing the UI."
    },
    {
      "id": "m1-iq2",
      "q": "Why use React Fragments (<>...</>)?",
      "a": "Fragments satisfy the single root element rule without adding extra wrapper <div> nodes to the DOM."
    }
  ],
  "miniProjects": [
    {
      "id": "m1-proj1",
      "title": "Student Profile Card",
      "difficulty": "Beginner",
      "description": "Display student details, skills badges, and Pass/Distinction badge using JSX expressions and Fragments.",
      "steps": [
        "Store student data in an object",
        "Use {} expressions and Fragment <>...</>",
        "Apply camelCase inline styles or className",
        "Self-close <img /> and <hr /> tags"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "className / htmlFor / onClick",
      "note": "CamelCase JSX attributes"
    },
    {
      "item": "<> ... </>",
      "note": "Fragment shorthand"
    },
    {
      "item": "style={{ fontSize: '16px' }}",
      "note": "Inline style JS object"
    }
  ]
};
