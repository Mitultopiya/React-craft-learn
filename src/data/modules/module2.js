// Module 2 course content with topic-specific learning guides.
export const module2 = {
  "id": "m2",
  "number": 2,
  "shortTitle": "Components & Props",
  "title": "Module 2: Components & Props",
  "level": "Beginner",
  "sourcePdf": "2.pdf",
  "topics": [
    {
      "id": "m2-t1",
      "title": "2.1 What are Components?",
      "readTime": "5 min read",
      "summary": "A component is a reusable UI block in React. Instead of writing the same UI again and again, we create a component once and reuse it wherever we need it. Example Here,...",
      "analogy": {
        "title": "Props Are Function Arguments",
        "text": "A React component is a JavaScript function returning UI, and props are its read-only arguments flowing top-down (One-Way Data Flow)."
      },
      "challengeGoal": "Master What are Components? and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Components & Props",
        "fileName": "ProductCard.jsx",
        "demoType": "props-card",
        "starterCode": "function Welcome() {\nreturn <h1>Welcome to React</h1>;\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "What are Components?",
          "body": "A component is a reusable UI block in React. Instead of writing the same UI again and again, we create a component once and reuse it wherever we need it. Example Here, Welcome is a React component. We can use it like this: <Welcome /> <Welcome /> Output Welcome to React Welcome to React Simple Definition Component = Reusable UI Block Examples of components: Navbar Button Card Footer 1 Sidebar LoginForm ProductCard StudentCard",
          "codeTitle": "WhatareComponents.jsx",
          "code": "function Welcome() {\nreturn <h1>Welcome to React</h1>;\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": {
        "title": "Mutating props directly inside a child",
        "brokenCode": "function Price(props) {\n  props.amount = props.amount * 0.9; // BUG!\n}",
        "fixedCode": "function Price({ amount }) {\n  const discounted = amount * 0.9; // FIX!\n}"
      },
      "learningGuide": {
        "overview": "A component is a reusable UI block in React. Instead of writing the same UI again and again, we create a component once and reuse it wherever we need it. Example Here,...",
        "whyItMatters": "Understanding What are Components? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t2",
      "title": "2.2 Functional Components",
      "readTime": "3 min read",
      "summary": "Basic Syntax Content Example Use the component: <Header /> Important Component names should normally start with an uppercase letter. 2 Correct: <Header />",
      "analogy": null,
      "challengeGoal": "Master Functional Components and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Functional Components",
          "body": "Basic Syntax Content Example Use the component: <Header /> Important Component names should normally start with an uppercase letter. 2 Correct: <Header />",
          "codeTitle": "FunctionalComponents.jsx",
          "code": "A functional component is a JavaScript function that returns JSX.\nfunction ComponentName() {\nreturn (\n<div>\n</div>\n);\n}\nfunction Header() {\nreturn <h1>My Website</h1>;\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}\nfunction Header() {\nreturn <h1>Header</h1>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Basic Syntax Content Example Use the component: <Header /> Important Component names should normally start with an uppercase letter. 2 Correct: <Header />",
        "whyItMatters": "Understanding Functional Components helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t3",
      "title": "2.3 Functional Component Example",
      "readTime": "3 min read",
      "summary": "<h2>Mitul</h2> <p>Full Stack Developer</p> <UserCard /> The UserCard component can be reused multiple times. <UserCard /> <UserCard /> <UserCard />",
      "analogy": null,
      "challengeGoal": "Master Functional Component Example and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Functional Component Example",
          "body": "<h2>Mitul</h2> <p>Full Stack Developer</p> <UserCard /> The UserCard component can be reused multiple times. <UserCard /> <UserCard /> <UserCard />",
          "codeTitle": "FunctionalComponentExa.jsx",
          "code": "function UserCard() {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "<h2>Mitul</h2> <p>Full Stack Developer</p> <UserCard /> The UserCard component can be reused multiple times. <UserCard /> <UserCard /> <UserCard />",
        "whyItMatters": "Understanding Functional Component Example helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t4",
      "title": "2.4 Class Components — Introduction Only",
      "readTime": "5 min read",
      "summary": "Before modern React, class components were commonly used. A class component uses JavaScript classes and extends React.Component . 3 Example class Welcome extends...",
      "analogy": null,
      "challengeGoal": "Master Class Components — Introduction Only and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Class Components — Introduction Only",
          "body": "Before modern React, class components were commonly used. A class component uses JavaScript classes and extends React.Component . 3 Example class Welcome extends React.Component { render() { Use it: Functional vs Class Component Functional Component ↓ JavaScript Function ↓ Returns JSX Class Component ↓ JavaScript Class ↓ Extends React.Component ↓ Uses render() Modern React Functional components are generally preferred for new React development. For beginners, focus mainly on functional components.",
          "codeTitle": "ClassComponentsIntrodu.jsx",
          "code": "import React from \"react\";\nreturn <h1>Welcome to React</h1>;\n}\n}\nfunction App() {\nreturn <Welcome />;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Before modern React, class components were commonly used. A class component uses JavaScript classes and extends React.Component . 3 Example class Welcome extends...",
        "whyItMatters": "Understanding Class Components — Introduction Only helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t5",
      "title": "2.5 Component Naming Rules",
      "readTime": "3 min read",
      "summary": "React components should follow proper naming conventions. 4 Rule 1 — Start with uppercase Correct: Incorrect: Rule 2 — Use PascalCase Recommended: Avoid: Rule 3 — Component...",
      "analogy": null,
      "challengeGoal": "Master Component Naming Rules and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Component Naming Rules",
          "body": "React components should follow proper naming conventions. 4 Rule 1 — Start with uppercase Correct: Incorrect: Rule 2 — Use PascalCase Recommended: Avoid: Rule 3 — Component name should describe its purpose Good: Not recommended: 5",
          "codeTitle": "ComponentNamingRules.jsx",
          "code": "function Header() {\nreturn <h1>Header</h1>;\n}\nfunction header() {\nreturn <h1>Header</h1>;\n}\nfunction UserCard() {}\nfunction ProductList() {}\nfunction LoginForm() {}\nfunction StudentProfile() {}\nfunction usercard() {}\nfunction product_list() {}\nfunction loginform() {}\nfunction Navbar() {}\nfunction Footer() {}\nfunction ProductCard() {}\nfunction StudentTable() {}\nfunction Box1() {}\nfunction Test() {}\nfunction ABC() {}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React components should follow proper naming conventions. 4 Rule 1 — Start with uppercase Correct: Incorrect: Rule 2 — Use PascalCase Recommended: Avoid: Rule 3 — Component...",
        "whyItMatters": "Understanding Component Naming Rules helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t6",
      "title": "2.6 Component Composition",
      "readTime": "3 min read",
      "summary": "Component composition means building a larger UI by combining smaller components. For example: App ├── Header ├── Sidebar ├── MainContent │ ├── ProductCard │ └── ProductCard...",
      "analogy": null,
      "challengeGoal": "Master Component Composition and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Component Composition",
          "body": "Component composition means building a larger UI by combining smaller components. For example: App ├── Header ├── Sidebar ├── MainContent │ ├── ProductCard │ └── ProductCard └── Footer Each part can be a separate component. Example Now combine them: <Header /> 6 <Sidebar /> <MainContent /> <Footer /> This is component composition.",
          "codeTitle": "ComponentComposition.jsx",
          "code": "function Header() {\nreturn <header>Header</header>;\n}\nfunction Sidebar() {\nreturn <aside>Sidebar</aside>;\n}\nfunction MainContent() {\nreturn <main>Main Content</main>;\n}\nfunction Footer() {\nreturn <footer>Footer</footer>;\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Component composition means building a larger UI by combining smaller components. For example: App ├── Header ├── Sidebar ├── MainContent │ ├── ProductCard │ └── ProductCard...",
        "whyItMatters": "Understanding Component Composition helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t7",
      "title": "2.7 Nesting Components",
      "readTime": "3 min read",
      "summary": "A component can be used inside another component. This is called component nesting. Example <h2>Product</h2> <Button /> Component structure: App ↓ Card ↓ Button 7",
      "analogy": null,
      "challengeGoal": "Master Nesting Components and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "Nesting Components",
          "body": "A component can be used inside another component. This is called component nesting. Example <h2>Product</h2> <Button /> Component structure: App ↓ Card ↓ Button 7",
          "codeTitle": "NestingComponents.jsx",
          "code": "function Button() {\nreturn <button>Click Me</button>;\n}\nfunction Card() {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn <Card />;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A component can be used inside another component. This is called component nesting. Example <h2>Product</h2> <Button /> Component structure: App ↓ Card ↓ Button 7",
        "whyItMatters": "Understanding Nesting Components helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t8",
      "title": "2.8 What are Props?",
      "readTime": "3 min read",
      "summary": "Props means Properties. Props are used to pass data from one component to another. Usually: Parent Component ↓ Props ↓ Child Component Example <User name=\"Mitul\" /> Here:...",
      "analogy": null,
      "challengeGoal": "Master What are Props? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "What are Props?",
          "body": "Props means Properties. Props are used to pass data from one component to another. Usually: Parent Component ↓ Props ↓ Child Component Example <User name=\"Mitul\" /> Here: name=\"Mitul\" is a prop. The child receives:",
          "codeTitle": "WhatareProps.jsx",
          "code": "function User({ name }) {\nreturn <h2>Hello {name}</h2>;\n}\nfunction App() {\nreturn (\n<div>\n</div>\n);\n}\nfunction User({ name })"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Props means Properties. Props are used to pass data from one component to another. Usually: Parent Component ↓ Props ↓ Child Component Example <User name=\"Mitul\" /> Here:...",
        "whyItMatters": "Understanding What are Props? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t9",
      "title": "2.9 Passing Props",
      "readTime": "3 min read",
      "summary": "Props are passed like HTML attributes. 8 Example <Student name=\"Mitul\" /> Output: Mitul",
      "analogy": null,
      "challengeGoal": "Master Passing Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "Passing Props",
          "body": "Props are passed like HTML attributes. 8 Example <Student name=\"Mitul\" /> Output: Mitul",
          "codeTitle": "PassingProps.jsx",
          "code": "function Student(props) {\nreturn <h2>{props.name}</h2>;\n}\nfunction App() {\nreturn (\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Props are passed like HTML attributes. 8 Example <Student name=\"Mitul\" /> Output: Mitul",
        "whyItMatters": "Understanding Passing Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t10",
      "title": "2.10 Passing Multiple Props",
      "readTime": "3 min read",
      "summary": "You can pass multiple props. <h2>{props.name}</h2> <p>Age: {props.age}</p> <p>Course: {props.course}</p> <Student name=\"Mitul\" age={24} course=\"Full Stack Development\" />",
      "analogy": null,
      "challengeGoal": "Master Passing Multiple Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-10",
          "heading": "Passing Multiple Props",
          "body": "You can pass multiple props. <h2>{props.name}</h2> <p>Age: {props.age}</p> <p>Course: {props.course}</p> <Student name=\"Mitul\" age={24} course=\"Full Stack Development\" />",
          "codeTitle": "PassingMultipleProps.jsx",
          "code": "function Student(props) {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "You can pass multiple props. <h2>{props.name}</h2> <p>Age: {props.age}</p> <p>Course: {props.course}</p> <Student name=\"Mitul\" age={24} course=\"Full Stack Development\" />",
        "whyItMatters": "Understanding Passing Multiple Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t11",
      "title": "2.11 Props Can Have Different Data Types",
      "readTime": "3 min read",
      "summary": "Props are not limited to strings. 9 You can pass: String Number Boolean Array Object Function JSX String <User name=\"Mitul\" /> Number Use {} : <User age={24} /> Boolean <User...",
      "analogy": null,
      "challengeGoal": "Master Props Can Have Different Data Types and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-11",
          "heading": "Props Can Have Different Data Types",
          "body": "Props are not limited to strings. 9 You can pass: String Number Boolean Array Object Function JSX String <User name=\"Mitul\" /> Number Use {} : <User age={24} /> Boolean <User isActive={true} /> Array <User skills={[\"HTML\", \"CSS\", \"JavaScript\"]} /> Object <User user={{ name: \"Mitul\", age: 24 />",
          "codeTitle": "PropsCanHaveDifferentD.jsx",
          "code": "}}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Props are not limited to strings. 9 You can pass: String Number Boolean Array Object Function JSX String <User name=\"Mitul\" /> Number Use {} : <User age={24} /> Boolean <User...",
        "whyItMatters": "Understanding Props Can Have Different Data Types helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t12",
      "title": "2.12 Destructuring Props",
      "readTime": "3 min read",
      "summary": "Instead of writing: 10 <h2>{props.name}</h2> <p>{props.age}</p> We can destructure props. <h2>{name}</h2> <p>{age}</p> This is cleaner and commonly used.",
      "analogy": null,
      "challengeGoal": "Master Destructuring Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-12",
          "heading": "Destructuring Props",
          "body": "Instead of writing: 10 <h2>{props.name}</h2> <p>{props.age}</p> We can destructure props. <h2>{name}</h2> <p>{age}</p> This is cleaner and commonly used.",
          "codeTitle": "DestructuringProps.jsx",
          "code": "function User(props) {\nreturn (\n<div>\n</div>\n);\n}\nfunction User({ name, age }) {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Instead of writing: 10 <h2>{props.name}</h2> <p>{props.age}</p> We can destructure props. <h2>{name}</h2> <p>{age}</p> This is cleaner and commonly used.",
        "whyItMatters": "Understanding Destructuring Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t13",
      "title": "2.13 Destructuring Multiple Props",
      "readTime": "3 min read",
      "summary": "<h2>{name}</h2> <p>Price: ₹{price}</p> <p>Category: {category}</p> <Product name=\"Laptop\" price={50000} category=\"Electronics\" /> 11",
      "analogy": null,
      "challengeGoal": "Master Destructuring Multiple Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-13",
          "heading": "Destructuring Multiple Props",
          "body": "<h2>{name}</h2> <p>Price: ₹{price}</p> <p>Category: {category}</p> <Product name=\"Laptop\" price={50000} category=\"Electronics\" /> 11",
          "codeTitle": "DestructuringMultipleP.jsx",
          "code": "function Product({ name, price, category }) {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "<h2>{name}</h2> <p>Price: ₹{price}</p> <p>Category: {category}</p> <Product name=\"Laptop\" price={50000} category=\"Electronics\" /> 11",
        "whyItMatters": "Understanding Destructuring Multiple Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t14",
      "title": "2.14 Default Props",
      "readTime": "3 min read",
      "summary": "Sometimes a prop may not be provided. You can provide a default value during destructuring. If we pass: <User name=\"Mitul\" /> Output: Hello Mitul If we use: <User /> Output:...",
      "analogy": null,
      "challengeGoal": "Master Default Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-14",
          "heading": "Default Props",
          "body": "Sometimes a prop may not be provided. You can provide a default value during destructuring. If we pass: <User name=\"Mitul\" /> Output: Hello Mitul If we use: <User /> Output: Hello Guest Multiple Defaults name = \"Guest\", age = 18, city = \"Unknown\" <h2>{name}</h2> <p>{age}</p> <p>{city}</p> 12",
          "codeTitle": "DefaultProps.jsx",
          "code": "function User({ name = \"Guest\" }) {\nreturn <h2>Hello {name}</h2>;\n}\nfunction User({\n}) {\nreturn (\n<div>\n</div>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Sometimes a prop may not be provided. You can provide a default value during destructuring. If we pass: <User name=\"Mitul\" /> Output: Hello Mitul If we use: <User /> Output:...",
        "whyItMatters": "Understanding Default Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t15",
      "title": "2.15 Props are Read-Only",
      "readTime": "3 min read",
      "summary": "Props should not be modified by the child component. Incorrect props.name = \"Rahul\"; Do not modify props. Correct Use props as input: If the component needs to change data,...",
      "analogy": null,
      "challengeGoal": "Master Props are Read-Only and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-15",
          "heading": "Props are Read-Only",
          "body": "Props should not be modified by the child component. Incorrect props.name = \"Rahul\"; Do not modify props. Correct Use props as input: If the component needs to change data, React state is generally used for data owned by that Important Rule Props → Read Only return a + b; You don't normally change a and b just to calculate the result. Similarly: 13",
          "codeTitle": "PropsareReadOnly.jsx",
          "code": "function User(props) {\nreturn <h2>{props.name}</h2>;\n}\nfunction User({ name }) {\nreturn <h2>{name}</h2>;\n}\ncomponent, or the parent can provide a function to request a change.\nThink of props like function arguments.\nfunction add(a, b) {\n}\nfunction User({ name }) {\nreturn <h2>{name}</h2>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Props should not be modified by the child component. Incorrect props.name = \"Rahul\"; Do not modify props. Correct Use props as input: If the component needs to change data,...",
        "whyItMatters": "Understanding Props are Read-Only helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t16",
      "title": "2.16 children Prop",
      "readTime": "3 min read",
      "summary": "React provides a special prop called: children It contains the content placed between the opening and closing component tags. Example {children} Use it: <Card> <h2>Hello</h2>...",
      "analogy": null,
      "challengeGoal": "Master children Prop and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-16",
          "heading": "children Prop",
          "body": "React provides a special prop called: children It contains the content placed between the opening and closing component tags. Example {children} Use it: <Card> <h2>Hello</h2> <p>Welcome to React</p> The content: <h2>Hello</h2> <p>Welcome to React</p> is received by: children 14",
          "codeTitle": "childrenProp.jsx",
          "code": "function Card({ children }) {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n</Card>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React provides a special prop called: children It contains the content placed between the opening and closing component tags. Example {children} Use it: <Card> <h2>Hello</h2>...",
        "whyItMatters": "Understanding children Prop helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t17",
      "title": "2.17 children with Text",
      "readTime": "3 min read",
      "summary": "<h2>{children}</h2> <Box> Hello Mitul Output: Hello Mitul",
      "analogy": null,
      "challengeGoal": "Master children with Text and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-17",
          "heading": "children with Text",
          "body": "<h2>{children}</h2> <Box> Hello Mitul Output: Hello Mitul",
          "codeTitle": "childrenwithText.jsx",
          "code": "function Box({ children }) {\nreturn (\n<div>\n</div>\n);\n}\nfunction App() {\nreturn (\n</Box>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "<h2>{children}</h2> <Box> Hello Mitul Output: Hello Mitul",
        "whyItMatters": "Understanding children with Text helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t18",
      "title": "2.18 children with Multiple Elements",
      "readTime": "3 min read",
      "summary": "{children} <Card> <h2>Product</h2> <p>This is a product description.</p> This makes the Card component highly reusable. 15",
      "analogy": null,
      "challengeGoal": "Master children with Multiple Elements and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-18",
          "heading": "children with Multiple Elements",
          "body": "{children} <Card> <h2>Product</h2> <p>This is a product description.</p> This makes the Card component highly reusable. 15",
          "codeTitle": "childrenwithMultipleEl.jsx",
          "code": "function Card({ children }) {\nreturn (\n<div className=\"card\">\n</div>\n);\n}\nfunction App() {\nreturn (\n<button>Buy Now</button>\n</Card>\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "{children} <Card> <h2>Product</h2> <p>This is a product description.</p> This makes the Card component highly reusable. 15",
        "whyItMatters": "Understanding children with Multiple Elements helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t19",
      "title": "2.19 Passing Functions as Props",
      "readTime": "3 min read",
      "summary": "Example Click Me alert(\"Button clicked\"); Data flow: App ↓ handleClick function ↓ Button ↓ button click ↓ handleClick()",
      "analogy": null,
      "challengeGoal": "Master Passing Functions as Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-19",
          "heading": "Passing Functions as Props",
          "body": "Example Click Me alert(\"Button clicked\"); Data flow: App ↓ handleClick function ↓ Button ↓ button click ↓ handleClick()",
          "codeTitle": "PassingFunctionsasProp.jsx",
          "code": "A parent component can pass a function to a child as a prop.\nfunction Button({ onClick }) {\nreturn (\n<button onClick={onClick}>\n</button>\n);\n}\nfunction App() {\nfunction handleClick() {\n}\nreturn (\n<Button onClick={handleClick} />\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Example Click Me alert(\"Button clicked\"); Data flow: App ↓ handleClick function ↓ Button ↓ button click ↓ handleClick()",
        "whyItMatters": "Understanding Passing Functions as Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t20",
      "title": "2.20 Passing Function with Arguments",
      "readTime": "3 min read",
      "summary": "Select User 16 console.log(name); <UserButton onSelect={handleUser} /> Output after clicking: Mitul",
      "analogy": null,
      "challengeGoal": "Master Passing Function with Arguments and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-20",
          "heading": "Passing Function with Arguments",
          "body": "Select User 16 console.log(name); <UserButton onSelect={handleUser} /> Output after clicking: Mitul",
          "codeTitle": "PassingFunctionwithArg.jsx",
          "code": "Sometimes we want the child to call a function with a value.\nfunction UserButton({ onSelect }) {\nreturn (\n<button onClick={() => onSelect(\"Mitul\")}>\n</button>\n);\n}\nfunction App() {\nfunction handleUser(name) {\n}\nreturn (\n);\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Select User 16 console.log(name); <UserButton onSelect={handleUser} /> Output after clicking: Mitul",
        "whyItMatters": "Understanding Passing Function with Arguments helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t21",
      "title": "2.21 Why Pass Functions as Props?",
      "readTime": "3 min read",
      "summary": "It allows a child component to communicate an action back to the parent. Example: Parent ↓ passes function ↓ Child ↓ user clicks button ↓ ↓ Parent handles action This is...",
      "analogy": null,
      "challengeGoal": "Master Why Pass Functions as Props? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-21",
          "heading": "Why Pass Functions as Props?",
          "body": "It allows a child component to communicate an action back to the parent. Example: Parent ↓ passes function ↓ Child ↓ user clicks button ↓ ↓ Parent handles action This is commonly used for: Buttons Forms Delete actions Edit actions Modal controls Search 17 Filters Selection",
          "codeTitle": "WhyPassFunctionsasProp.jsx",
          "code": "function executes"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "It allows a child component to communicate an action back to the parent. Example: Parent ↓ passes function ↓ Child ↓ user clicks button ↓ ↓ Parent handles action This is...",
        "whyItMatters": "Understanding Why Pass Functions as Props? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t22",
      "title": "2.22 Prop Drilling",
      "readTime": "3 min read",
      "summary": "Prop drilling happens when data needs to pass through multiple components even though some middle components don't actually need the data. Example: App ↓ user Dashboard ↓...",
      "analogy": null,
      "challengeGoal": "Master Prop Drilling and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-22",
          "heading": "Prop Drilling",
          "body": "Prop drilling happens when data needs to pass through multiple components even though some middle components don't actually need the data. Example: App ↓ user Dashboard ↓ user Layout ↓ user Profile Suppose Profile needs the user. But Dashboard and Layout don't need it. Still, the data is passed through them. Example name: \"Mitul\" 18 Data travels: App ↓ Dashboard ↓ Layout ↓ Profile This is called prop drilling.",
          "codeTitle": "PropDrilling.jsx",
          "code": "function App() {\nconst user = {\n};\nreturn <Dashboard user={user} />;\n}\nfunction Dashboard({ user }) {\nreturn <Layout user={user} />;\n}\nfunction Layout({ user }) {\nreturn <Profile user={user} />;\n}\nfunction Profile({ user }) {\nreturn <h2>{user.name}</h2>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Prop drilling happens when data needs to pass through multiple components even though some middle components don't actually need the data. Example: App ↓ user Dashboard ↓...",
        "whyItMatters": "Understanding Prop Drilling helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t23",
      "title": "2.23 Why is Prop Drilling a Problem?",
      "readTime": "3 min read",
      "summary": "Small applications may not have a problem. But in large applications: App ↓ Component A ↓ Component B ↓ Component C ↓ Component D ↓ Component E Passing the same props through...",
      "analogy": null,
      "challengeGoal": "Master Why is Prop Drilling a Problem? and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-23",
          "heading": "Why is Prop Drilling a Problem?",
          "body": "Small applications may not have a problem. But in large applications: App ↓ Component A ↓ Component B ↓ Component C ↓ Component D ↓ Component E Passing the same props through many components can make code: Hard to maintain Hard to understand Hard to refactor More repetitive React provides other patterns for shared data, such as Context, which you can learn later.",
          "codeTitle": "WhyisPropDrillingaProb.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Small applications may not have a problem. But in large applications: App ↓ Component A ↓ Component B ↓ Component C ↓ Component D ↓ Component E Passing the same props through...",
        "whyItMatters": "Understanding Why is Prop Drilling a Problem? helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t24",
      "title": "2.24 PropTypes — Introduction",
      "readTime": "5 min read",
      "summary": "PropTypes is a development-time tool used to describe the expected types of props. 19 It can help catch incorrect prop types during development. Install it if needed: Example...",
      "analogy": null,
      "challengeGoal": "Master PropTypes — Introduction and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-24",
          "heading": "PropTypes — Introduction",
          "body": "PropTypes is a development-time tool used to describe the expected types of props. 19 It can help catch incorrect prop types during development. Install it if needed: Example <h2>{name}</h2> <p>{age}</p> User.propTypes = { name: PropTypes.string, age: PropTypes.number Now React tooling can warn during development if incorrect types are passed. Example: <User name=\"Mitul\" age=\"Twenty Four\" /> Here age is expected to be a number, but a string was provided.",
          "codeTitle": "PropTypesIntroduction.jsx",
          "code": "npm install prop-types\nimport PropTypes from \"prop-types\";\nfunction User({ name, age }) {\nreturn (\n<div>\n</div>\n);\n}\n};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "PropTypes is a development-time tool used to describe the expected types of props. 19 It can help catch incorrect prop types during development. Install it if needed: Example...",
        "whyItMatters": "Understanding PropTypes — Introduction helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t25",
      "title": "2.25 Common PropTypes",
      "readTime": "3 min read",
      "summary": "PropTypes.string PropTypes.number PropTypes.bool PropTypes.array PropTypes.object PropTypes.func 20 PropTypes.node PropTypes.element Example User.propTypes = { name:...",
      "analogy": null,
      "challengeGoal": "Master Common PropTypes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-25",
          "heading": "Common PropTypes",
          "body": "PropTypes.string PropTypes.number PropTypes.bool PropTypes.array PropTypes.object PropTypes.func 20 PropTypes.node PropTypes.element Example User.propTypes = { name: PropTypes.string, age: PropTypes.number, isActive: PropTypes.bool, skills: PropTypes.array, user: PropTypes.object, onClick: PropTypes.func",
          "codeTitle": "CommonPropTypes.jsx",
          "code": "};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "PropTypes.string PropTypes.number PropTypes.bool PropTypes.array PropTypes.object PropTypes.func 20 PropTypes.node PropTypes.element Example User.propTypes = { name:...",
        "whyItMatters": "Understanding Common PropTypes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t26",
      "title": "2.26 Required Props",
      "readTime": "3 min read",
      "summary": "You can mark a prop as required using: .isRequired Example: User.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number.isRequired Now name and age are...",
      "analogy": null,
      "challengeGoal": "Master Required Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-26",
          "heading": "Required Props",
          "body": "You can mark a prop as required using: .isRequired Example: User.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number.isRequired Now name and age are expected to be provided.",
          "codeTitle": "RequiredProps.jsx",
          "code": "};"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "You can mark a prop as required using: .isRequired Example: User.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number.isRequired Now name and age are...",
        "whyItMatters": "Understanding Required Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t27",
      "title": "2.27 Complete Components + Props Example",
      "readTime": "5 min read",
      "summary": "name, age = 18, role = \"Student\", children, onSelect 21 <h2>{name}</h2> <p>Age: {age}</p> <p>Role: {role}</p> {children} Select UserCard.propTypes = { name:...",
      "analogy": null,
      "challengeGoal": "Master Complete Components + Props Example and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-27",
          "heading": "Complete Components + Props Example",
          "body": "name, age = 18, role = \"Student\", children, onSelect 21 <h2>{name}</h2> <p>Age: {age}</p> <p>Role: {role}</p> {children} Select UserCard.propTypes = { name: PropTypes.string.isRequired, age: PropTypes.number, role: PropTypes.string, children: PropTypes.node, onSelect: PropTypes.func.isRequired console.log(\"Selected:\", name); <UserCard name=\"Mitul\" age={24} role=\"Full Stack Developer\" onSelect={handleSelect} > <p>Welcome to my profile.</p>",
          "codeTitle": "CompleteComponentsProp.jsx",
          "code": "import PropTypes from \"prop-types\";\nfunction UserCard({\n}) {\nreturn (\n<div className=\"card\">\n<button onClick={() => onSelect(name)}>\n</button>\n</div>\n);\n}\n};\nfunction App() {\nfunction handleSelect(name) {\n}\nreturn (\n</UserCard>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "name, age = 18, role = \"Student\", children, onSelect 21 <h2>{name}</h2> <p>Age: {age}</p> <p>Role: {role}</p> {children} Select UserCard.propTypes = { name:...",
        "whyItMatters": "Understanding Complete Components + Props Example helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t28",
      "title": "2.28 Complete Component Structure",
      "readTime": "3 min read",
      "summary": "A React application can be structured like this: App │ ├── Navbar 22 │ ├── Hero │ ├── UserSection │ ├── UserCard │ ├── UserCard │ └── UserCard │ ├── ProductSection │ ├──...",
      "analogy": null,
      "challengeGoal": "Master Complete Component Structure and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-28",
          "heading": "Complete Component Structure",
          "body": "A React application can be structured like this: App │ ├── Navbar 22 │ ├── Hero │ ├── UserSection │ ├── UserCard │ ├── UserCard │ └── UserCard │ ├── ProductSection │ ├── ProductCard │ ├── ProductCard │ └── ProductCard │ └── Footer Each component has a specific responsibility.",
          "codeTitle": "CompleteComponentStruc.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A React application can be structured like this: App │ ├── Navbar 22 │ ├── Hero │ ├── UserSection │ ├── UserCard │ ├── UserCard │ └── UserCard │ ├── ProductSection │ ├──...",
        "whyItMatters": "Understanding Complete Component Structure helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t29",
      "title": "2.29 Real-World Example — Product Card",
      "readTime": "3 min read",
      "summary": "ProductCard.jsx name, price, image, onBuy <img src={image} alt={name} /> <h2>{name}</h2> <p>₹{price}</p> Buy Now 23 App.jsx console.log(\"Buying:\", productName); <ProductCard...",
      "analogy": null,
      "challengeGoal": "Master Real-World Example — Product Card and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-29",
          "heading": "Real-World Example — Product Card",
          "body": "ProductCard.jsx name, price, image, onBuy <img src={image} alt={name} /> <h2>{name}</h2> <p>₹{price}</p> Buy Now 23 App.jsx console.log(\"Buying:\", productName); <ProductCard name=\"Laptop\" price={50000} image=\"/laptop.jpg\" onBuy={handleBuy} /> <ProductCard name=\"Mobile\" price={25000} image=\"/mobile.jpg\" onBuy={handleBuy} /> The same component is reused for different products.",
          "codeTitle": "RealWorldExampleProduc.jsx",
          "code": "function ProductCard({\n}) {\nreturn (\n<div className=\"product-card\">\n<button onClick={() => onBuy(name)}>\n</button>\n</div>\n);\n}\nexport default ProductCard;\nimport ProductCard from \"./ProductCard\";\nfunction App() {\nfunction handleBuy(productName) {\n}\nreturn (\n<div>\n</div>\n);\n}\nexport default App;"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "ProductCard.jsx name, price, image, onBuy <img src={image} alt={name} /> <h2>{name}</h2> <p>₹{price}</p> Buy Now 23 App.jsx console.log(\"Buying:\", productName); <ProductCard...",
        "whyItMatters": "Understanding Real-World Example — Product Card helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t30",
      "title": "2.30 Important Difference: Component vs Props",
      "readTime": "3 min read",
      "summary": "Component ↓ Reusable UI Props ↓ Data passed into that UI Example: <ProductCard name=\"Laptop\" 24 price={50000} /> Here: ProductCard → Component name → Prop price → Prop",
      "analogy": null,
      "challengeGoal": "Master Important Difference: Component vs Props and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-30",
          "heading": "Important Difference: Component vs Props",
          "body": "Component ↓ Reusable UI Props ↓ Data passed into that UI Example: <ProductCard name=\"Laptop\" 24 price={50000} /> Here: ProductCard → Component name → Prop price → Prop",
          "codeTitle": "ImportantDifferenceCom.jsx",
          "code": null
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Component ↓ Reusable UI Props ↓ Data passed into that UI Example: <ProductCard name=\"Laptop\" 24 price={50000} /> Here: ProductCard → Component name → Prop price → Prop",
        "whyItMatters": "Understanding Important Difference: Component vs Props helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t31",
      "title": "2.31 Important Difference: Props vs State",
      "readTime": "3 min read",
      "summary": "PROPS ↓ Passed from parent ↓ Read-only inside child STATE ↓ Data managed by a component ↓ Can change through React state updates Example: Here name is passed as a prop. State...",
      "analogy": null,
      "challengeGoal": "Master Important Difference: Props vs State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-31",
          "heading": "Important Difference: Props vs State",
          "body": "PROPS ↓ Passed from parent ↓ Read-only inside child STATE ↓ Data managed by a component ↓ Can change through React state updates Example: Here name is passed as a prop. State is a separate React concept that you will learn later. 25",
          "codeTitle": "ImportantDifferencePro.jsx",
          "code": "function App() {\nconst name = \"Mitul\";\nreturn <User name={name} />;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "PROPS ↓ Passed from parent ↓ Read-only inside child STATE ↓ Data managed by a component ↓ Can change through React state updates Example: Here name is passed as a prop. State...",
        "whyItMatters": "Understanding Important Difference: Props vs State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m2-t32",
      "title": "2.32 Common Mistakes",
      "readTime": "3 min read",
      "summary": "Mistake 1 — Lowercase component name Prefer: Mistake 2 — Forgetting {} for JavaScript expressions Incorrect: <p>Age: age</p> Correct: <p>Age: {age}</p> Mistake 3 — Modifying...",
      "analogy": null,
      "challengeGoal": "Master Common Mistakes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-32",
          "heading": "Common Mistakes",
          "body": "Mistake 1 — Lowercase component name Prefer: Mistake 2 — Forgetting {} for JavaScript expressions Incorrect: <p>Age: age</p> Correct: <p>Age: {age}</p> Mistake 3 — Modifying props Incorrect: name = \"Rahul\"; Props should be treated as read-only. Incorrect: 26 Click Correct: Click For arguments: Click",
          "codeTitle": "CommonMistakes.jsx",
          "code": "function userCard() {\nreturn <div>User</div>;\n}\nfunction UserCard() {\nreturn <div>User</div>;\n}\nfunction User({ name }) {\n}\nMistake 4 — Calling a function immediately\n<button onClick={handleClick()}>\n</button>\n<button onClick={handleClick}>\n</button>\n<button onClick={() => handleClick(\"Mitul\")}>\n</button>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Mistake 1 — Lowercase component name Prefer: Mistake 2 — Forgetting {} for JavaScript expressions Incorrect: <p>Age: age</p> Correct: <p>Age: {age}</p> Mistake 3 — Modifying...",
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
      "id": "m2-t33",
      "title": "2.33 Data Flow in React",
      "readTime": "3 min read",
      "summary": "The common direction of data flow is: Parent ↓ Props ↓ Child Example: Data flow: 27 App ↓ name ↓ Profile This is called one-way data flow.",
      "analogy": null,
      "challengeGoal": "Master Data Flow in React and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-33",
          "heading": "Data Flow in React",
          "body": "The common direction of data flow is: Parent ↓ Props ↓ Child Example: Data flow: 27 App ↓ name ↓ Profile This is called one-way data flow.",
          "codeTitle": "DataFlowinReact.jsx",
          "code": "function App() {\nconst username = \"Mitul\";\nreturn <Profile name={username} />;\n}\nfunction Profile({ name }) {\nreturn <h2>{name}</h2>;\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "The common direction of data flow is: Parent ↓ Props ↓ Child Example: Data flow: 27 App ↓ name ↓ Profile This is called one-way data flow.",
        "whyItMatters": "Understanding Data Flow in React helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m2-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "What happens if you name a component `userCard` (lowercase) and render `<userCard />`?",
      "options": [
        "Renders normally",
        "React treats it as an unknown HTML tag",
        "Throws syntax error",
        "Auto-capitalizes"
      ],
      "correctIndex": 1,
      "hint": "React uses PascalCase to detect custom components.",
      "answer": "React treats lowercase tags as HTML elements. Always use PascalCase (UserCard)."
    },
    {
      "id": "m2-q2",
      "type": "Coding Task",
      "difficulty": "Medium",
      "prompt": "How do you pass a function prop so a child button sends back `item.id`?",
      "hint": "Use an arrow function inside onClick.",
      "answer": "<button onClick={() => onSelect(item.id)}>Select</button>"
    }
  ],
  "interviewQs": [
    {
      "id": "m2-iq1",
      "q": "What is Prop Drilling?",
      "a": "Passing props through multiple intermediate components that don't use them just to reach a deep child."
    },
    {
      "id": "m2-iq2",
      "q": "Props vs State?",
      "a": "Props are external read-only inputs from parent; State is internal mutable data owned by the component."
    }
  ],
  "miniProjects": [
    {
      "id": "m2-proj1",
      "title": "Student Management UI (5+ Cards)",
      "difficulty": "Beginner",
      "description": "Render 5+ reusable StudentCard components inside a CardWrapper using props.children.",
      "steps": [
        "Build CardWrapper with props.children",
        "Build StudentCard with destructured + default props",
        "Pass onSelect callback prop",
        "Render 5+ student cards"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "function Card({ name = 'Guest' })",
      "note": "Destructuring + default prop"
    },
    {
      "item": "props.children",
      "note": "Nested JSX passed inside wrapper component"
    },
    {
      "item": "One-Way Data Flow",
      "note": "Props flow Parent -> Child"
    }
  ]
};
