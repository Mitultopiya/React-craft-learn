// Module 7 course content with topic-specific learning guides.
export const module7 = {
  "id": "m7",
  "number": 7,
  "shortTitle": "Forms & Zod Validation",
  "title": "Module 7: Forms, Controlled Components & Zod",
  "level": "Intermediate",
  "sourcePdf": "7.pdf",
  "topics": [
    {
      "id": "m7-t1",
      "title": "7.1 Controlled vs Uncontrolled Components",
      "readTime": "5 min read",
      "summary": "Every form field has a value. The question is: who keeps that value? Type Who keeps the value? Real-life example Controlled React (in state) A teacher writes every answer on...",
      "analogy": {
        "title": "Whiteboard vs. Notebook (Controlled vs. Uncontrolled)",
        "text": "Controlled inputs keep the live value on React's shared whiteboard (useState) on every keystroke; uncontrolled inputs keep it in the DOM notebook and read it on submit via useRef."
      },
      "challengeGoal": "Master Controlled vs Uncontrolled Components and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Forms & Zod Validation",
        "fileName": "SignUpForm.jsx",
        "demoType": "forms-controlled",
        "starterCode": "// Practice For many files, add multiple to the input and use Array.from(e.target.files). here!\nexport default function Demo() {\n  return <h3>For many files, add multiple to the input and use Array.from(e.target.files).</h3>;\n}"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "Controlled vs Uncontrolled Components",
          "body": "Every form field has a value. The question is: who keeps that value? Type Who keeps the value? Real-life example Controlled React (in state) A teacher writes every answer on the board. The board is the truth. Uncontrolled The browser (the DOM) Students keep answers in their notebooks. The teacher looks only when needed. Controlled input You give the input a value from state, and an onChange that updates the state. React is always in charge. value={name} /> <p>Hello, {name}</p> Output (on screen): Before typing: Hello, After typing \"Riya\": Hello, Riya React: Forms and Controlled Components | Page 2 What happens when you type a letter: Step What happens 1 The user types a letter 2 onChange runs 3 setName(e.target.value) updates the state 4 React re-renders the input with the new value Uncontrolled input You do not use state. The browser keeps the value. You read it only when you need it, using a ref. Use defaultValue for a starting value. e.preventDefault(); console.log(inputRef.current.value); // read it now <form onSubmit={handleSubmit}> Output (console): Type \"Typed\" and click...",
          "codeTitle": "ControlledvsUncontroll.jsx",
          "code": "import { useState } from \"react\";\nfunction Hello() {\n  const [name, setName] = useState(\"\");\n  return (\n    <div>\n      <input\n        onChange={(e) => setName(e.target.value)}\n    </div>\n  );\n}\nimport { useRef } from \"react\";\nfunction UncontrolledDemo() {\n  const inputRef = useRef(null);\n  function handleSubmit(e) {\n  }\n  return (\n      <input ref={inputRef} defaultValue=\"Start\" />\n      <button>Go</button>\n    </form>\n  );\n}\n<input value=\"fixed\" />          // value but no onChange\nconst [name, setName] = useState();       // starts as undefined\n<input value={name} onChange={(e) => setName(e.target.value)} />\nFix: always start with an empty string: useState(\"\"). An input must not switch between controlled"
        }
      ],
      "commonMistake": {
        "title": "Initializing controlled input state as undefined",
        "brokenCode": "const [email, setEmail] = useState(); // Console warning!",
        "fixedCode": "const [email, setEmail] = useState(''); // Always use empty string"
      },
      "learningGuide": {
        "overview": "Every form field has a value. The question is: who keeps that value? Type Who keeps the value? Real-life example Controlled React (in state) A teacher writes every answer on...",
        "whyItMatters": "Understanding Controlled vs Uncontrolled Components helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t2",
      "title": "7.2 Input, Textarea and Select",
      "readTime": "5 min read",
      "summary": "In React, all three work the same way: value + onChange. This is simpler than plain HTML. Element In plain HTML In React <textarea> text between the tags value={state} (like...",
      "analogy": null,
      "challengeGoal": "Master Input, Textarea and Select and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Input, Textarea and Select",
          "body": "In React, all three work the same way: value + onChange. This is simpler than plain HTML. Element In plain HTML In React <textarea> text between the tags value={state} (like an input) <select> selected on an option value={state} on the select React: Forms and Controlled Components | Page 4 <textarea value={message} /> <option value=\"surat\">Surat</option> <option value=\"pune\">Pune</option> <p>{message} | {city}</p> Output (on screen): At the start: Hi | surat After typing \"Hello there\" and choosing Pune: Hello there | pune Tip: The value of the <select> must match the value of one of its options.",
          "codeTitle": "InputTextareaandSelect.jsx",
          "code": "<input> value attribute value={state}\nfunction MessageForm() {\n  const [message, setMessage] = useState(\"Hi\");\n  const [city, setCity] = useState(\"surat\");\n  return (\n    <div>\n        onChange={(e) => setMessage(e.target.value)}\n      <select value={city} onChange={(e) => setCity(e.target.value)}>\n      </select>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "In React, all three work the same way: value + onChange. This is simpler than plain HTML. Element In plain HTML In React <textarea> text between the tags value={state} (like...",
        "whyItMatters": "Understanding Input, Textarea and Select helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t3",
      "title": "7.3 Checkbox and Radio",
      "readTime": "5 min read",
      "summary": "These two are different. They use checked (true or false), not value. Input Prop to control it Read it with State type Checkbox (one) checked={state} e.target.checked true /...",
      "analogy": null,
      "challengeGoal": "Master Checkbox and Radio and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Checkbox and Radio",
          "body": "These two are different. They use checked (true or false), not value. Input Prop to control it Read it with State type Checkbox (one) checked={state} e.target.checked true / false Radio group checked={state === value} e.target.value string Checkboxes (many) checked={list.includes (x)} toggle in an array array React: Forms and Controlled Components | Page 5 if (hobbies.includes(hobby)) { setHobbies([...hobbies, hobby]); // add {/* one checkbox: true or false */} <label> type=\"checkbox\" checked={agree} /> I agree {/* radio group: choose only one */} <label key={s}> type=\"radio\" name=\"size\" value={s} checked={size === s} /> {s} ))} {/* many checkboxes: keep an array */} <label key={hobby}> type=\"checkbox\" checked={hobbies.includes(hobby)} /> {hobby} ))} <p>{JSON.stringify({ agree, size, hobbies })}</p> React: Forms and Controlled Components | Page 6 Output (on screen): At the start: {\"agree\":false,\"size\":\"M\",\"hobbies\":[]} Click: I agree, then L, then Music, then Chess, then Music again: {\"agree\":true,\"size\":\"L\",\"hobbies\":[\"Chess\"]} All radio buttons in a group share the same name....",
          "codeTitle": "CheckboxandRadio.jsx",
          "code": "function Preferences() {\n  const [agree, setAgree] = useState(false);\n  const [size, setSize] = useState(\"M\");\n  const [hobbies, setHobbies] = useState([]);\n  function toggleHobby(hobby) {\n      setHobbies(hobbies.filter((h) => h !== hobby));   // remove\n    } else {\n    }\n  }\n  return (\n    <div>\n        <input\n          onChange={(e) => setAgree(e.target.checked)}\n      </label>\n      {[\"S\", \"M\", \"L\"].map((s) => (\n          <input\n            onChange={(e) => setSize(e.target.value)}\n        </label>\n      {[\"Music\", \"Chess\"].map((hobby) => (\n          <input\n            onChange={() => toggleHobby(hobby)}\n        </label>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "These two are different. They use checked (true or false), not value. Input Prop to control it Read it with State type Checkbox (one) checked={state} e.target.checked true /...",
        "whyItMatters": "Understanding Checkbox and Radio helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t4",
      "title": "7.4 Handling Multiple Inputs with One Handler",
      "readTime": "5 min read",
      "summary": "A form with 10 fields should not need 10 useState calls and 10 handlers. Instead, keep one object in state and use one handler. The trick: give each input a name that matches...",
      "analogy": null,
      "challengeGoal": "Master Handling Multiple Inputs with One Handler and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Handling Multiple Inputs with One Handler",
          "body": "A form with 10 fields should not need 10 useState calls and 10 handlers. Instead, keep one object in state and use one handler. The trick: give each input a name that matches its key in the state object. Then use [name] to update the right key. name: \"\", email: \"\", subscribe: false, ...prev, [name]: type === \"checkbox\" ? checked : value, <form> type=\"checkbox\" name=\"subscribe\" checked={form.subscribe} onChange={handleChange} /> <p>{JSON.stringify(form)}</p> Output (on screen): Type \"Riya\", type \"riya@mail.com\", tick the checkbox: {\"name\":\"Riya\",\"email\":\"riya@mail.com\",\"subscribe\":true} React: Forms and Controlled Components | Page 7 Part Meaning ...prev Copy all the old values [name]: value Change only the key that matches the field's name (computed key) type === \"checkbox\" ? checked : value Checkboxes use checked, other inputs use value Common bug: If the name attribute does not match the key in your state exactly (for example Email vs email), a new wrong key is created.",
          "codeTitle": "HandlingMultipleInputs.jsx",
          "code": "function SignupForm() {\n  const [form, setForm] = useState({\n  });\n  function handleChange(e) {\n    const { name, value, type, checked } = e.target;\n    setForm((prev) => ({\n    }));\n  }\n  return (\n      <input name=\"name\" value={form.name} onChange={handleChange} />\n      <input name=\"email\" value={form.email} onChange={handleChange} />\n      <input\n    </form>\n  );\n}\nconst { name, value } = e.target Get the field's name and its new value"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A form with 10 fields should not need 10 useState calls and 10 handlers. Instead, keep one object in state and use one handler. The trick: give each input a name that matches...",
        "whyItMatters": "Understanding Handling Multiple Inputs with One Handler helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t5",
      "title": "7.5 Form Submission",
      "readTime": "5 min read",
      "summary": "Put onSubmit on the <form>, not onClick on the button. That way pressing Enter also submits the form. Always call e.preventDefault(). Without it, the browser reloads the page...",
      "analogy": null,
      "challengeGoal": "Master Form Submission and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Form Submission",
          "body": "Put onSubmit on the <form>, not onClick on the button. That way pressing Enter also submits the form. Always call e.preventDefault(). Without it, the browser reloads the page and you lose all your state. setForm({ ...form, [e.target.name]: e.target.value }); e.preventDefault(); // stop the page reload console.log(\"Submitted:\", form); setForm({ email: \"\", password: \"\" }); // clear the form <form onSubmit={handleSubmit}> name=\"password\" type=\"password\" value={form.password} onChange={handleChange} /> Output (console): Type riya@mail.com and secret123, then click Log in: Submitted: { email: 'riya@mail.com', password: 'secret123' } (then both fields become empty) React: Forms and Controlled Components | Page 8 Shortcut: FormData (for uncontrolled forms) If your inputs have name attributes, the browser can collect all the values for you. e.preventDefault(); console.log(data); <form onSubmit={handleSubmit}> Output (console): { username: 'riya', city: 'Surat' } After a successful submit, you would usually send the data to a server, for example with fetch().",
          "codeTitle": "FormSubmission.jsx",
          "code": "function LoginForm() {\n  const [form, setForm] = useState({ email: \"\", password: \"\" });\n  function handleChange(e) {\n  }\n  function handleSubmit(e) {\n  }\n  return (\n      <input name=\"email\" value={form.email} onChange={handleChange} />\n      <input\n      <button type=\"submit\">Log in</button>\n    </form>\n  );\n}\nfunction QuickForm() {\n  function handleSubmit(e) {\n    const data = Object.fromEntries(new FormData(e.target));\n  }\n  return (\n      <input name=\"username\" defaultValue=\"riya\" />\n      <input name=\"city\" defaultValue=\"Surat\" />\n      <button>Save</button>\n    </form>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Put onSubmit on the <form>, not onClick on the button. That way pressing Enter also submits the form. Always call e.preventDefault(). Without it, the browser reloads the page...",
        "whyItMatters": "Understanding Form Submission helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t6",
      "title": "7.6 Basic Validation",
      "readTime": "5 min read",
      "summary": "Validation means checking that the user's input is correct before using it. A simple plan that works well: Step What to do 1 Keep an errors object in state 3 Call it on...",
      "analogy": null,
      "challengeGoal": "Master Basic Validation and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Basic Validation",
          "body": "Validation means checking that the user's input is correct before using it. A simple plan that works well: Step What to do 1 Keep an errors object in state 3 Call it on submit. Stop if there are errors 4 Show each error message under its field React: Forms and Controlled Components | Page 9 if (!email.includes(\"@\")) { newErrors.email = \"Enter a valid email\"; if (password.length < 6) { newErrors.password = \"Password must be at least 6 characters\"; return newErrors; e.preventDefault(); setErrors(newErrors); if (Object.keys(newErrors).length === 0) { console.log(\"Submitted:\", email); <form onSubmit={handleSubmit}> type=\"password\" value={password} /> What the user does What happens Clicks Sign up with empty fields Shows both errors: \"Enter a valid email\" and \"Password must be at least 6 characters\" Email riya@mail.com, password abc Shows only: \"Password must be at least 6 characters\" Email riya@mail.com, password secret123 No errors. Console: Submitted: riya@mail.com Good to know: HTML has built-in checks too: required, minLength, type=\"email\". They are handy for simple cases. For...",
          "codeTitle": "BasicValidation.jsx",
          "code": "2 Write a validate() function that returns the errors\nfunction SignupForm() {\n  const [email, setEmail] = useState(\"\");\n  const [password, setPassword] = useState(\"\");\n  const [errors, setErrors] = useState({});\n  function validate() {\n    const newErrors = {};\n    }\n    }\n  }\n  function handleSubmit(e) {\n    const newErrors = validate();\n    }\n  }\n  return (\n      <input value={email} onChange={(e) => setEmail(e.target.value)} />\n      {errors.email && <p className=\"error\">{errors.email}</p>}\n      <input\n        onChange={(e) => setPassword(e.target.value)}\n      {errors.password && <p className=\"error\">{errors.password}</p>}\n      <button type=\"submit\">Sign up</button>\n    </form>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Validation means checking that the user's input is correct before using it. A simple plan that works well: Step What to do 1 Keep an errors object in state 3 Call it on...",
        "whyItMatters": "Understanding Basic Validation helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t7",
      "title": "7.7 File Input Basics",
      "readTime": "5 min read",
      "summary": "A file input is always uncontrolled. For safety, you cannot set its value with code. You only read the file the user chose, from e.target.files. if (file) {...",
      "analogy": null,
      "challengeGoal": "Master File Input Basics and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "File Input Basics",
          "body": "A file input is always uncontrolled. For safety, you cannot set its value with code. You only read the file the user chose, from e.target.files. if (file) { setInfo(`${file.name} | ${file.size} bytes | ${file.type}`); <p>{info}</p> Output (on screen): Before choosing: No file chosen After choosing: photo.png | 52341 bytes | image/png (the size is just an example) File property Meaning file.name File name, like photo.png file.size Size in bytes file.type Type, like image/png Check the file, show a preview, and upload it if (!file.type.startsWith(\"image/\")) { setError(\"Please choose an image\"); return; if (file.size > MAX_SIZE) { setError(\"File must be smaller than 2 MB\"); return; data.append(\"avatar\", file); fetch(\"/api/upload\", { method: \"POST\", body: data }); React: Forms and Controlled Components | Page 11 Tips: 1. For many files, add multiple to the input and use Array.from(e.target.files). 2. Do not set the Content-Type header yourself when sending FormData. The browser adds the right one. 3. Setting a file input's value (like value=\"x\") throws an error: This input element...",
          "codeTitle": "FileInputBasics.jsx",
          "code": "function FileDemo() {\n  const [info, setInfo] = useState(\"No file chosen\");\n  function handleChange(e) {\n    const file = e.target.files[0];        // the first chosen file\n    }\n  }\n  return (\n    <div>\n      <input type=\"file\" onChange={handleChange} />\n    </div>\n  );\n}\nconst MAX_SIZE = 2 * 1024 * 1024;               // 2 MB\n}\n}\nconst previewUrl = URL.createObjectURL(file);   // use in <img src={previewUrl} />\n// Upload with FormData\nconst data = new FormData();"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A file input is always uncontrolled. For safety, you cannot set its value with code. You only read the file the user chose, from e.target.files. if (file) {...",
        "whyItMatters": "Understanding File Input Basics helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t8",
      "title": "7.8 React Hook Form (Intro)",
      "readTime": "5 min read",
      "summary": "React Hook Form is a popular library that makes forms shorter and faster. You do not need useState for every field. It keeps the values for you (using uncontrolled inputs),...",
      "analogy": null,
      "challengeGoal": "Master React Hook Form (Intro) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "React Hook Form (Intro)",
          "body": "React Hook Form is a popular library that makes forms shorter and faster. You do not need useState for every field. It keeps the values for you (using uncontrolled inputs), so typing does not re-render your whole form. Tool What it does useForm() Starts a form and gives you the tools below register(\"name\", rules) Connects an input to the form and adds the validation rules handleSubmit(fn) Runs validation first. Calls fn only if everything is valid formState.errors Contains the error messages defaultValues / reset() Set starting values / clear the form watch(\"name\") Read a field's current value while the user types React: Forms and Controlled Components | Page 12 register, handleSubmit, formState: { errors }, console.log(data); <form onSubmit={handleSubmit(onSubmit)}> {errors.name && <p>{errors.name.message}</p>} {...register(\"email\", { required: \"Email is required\", pattern: { value: /\\S+@\\S+\\.\\S+/, message: \"Email is not valid\", /> {errors.email && <p>{errors.email.message}</p>} What the user does What happens Clicks Send with empty fields Shows \"Name is required\" and \"Email is...",
          "codeTitle": "ReactHookFormIntro.jsx",
          "code": "Install it: npm install react-hook-form\nimport { useForm } from \"react-hook-form\";\nfunction ContactForm() {\n  const {\n  } = useForm();\n  function onSubmit(data) {\n  }\n  return (\n      <input {...register(\"name\", { required: \"Name is required\" })} />\n      <input\n          },\n        })}\n      <button type=\"submit\">Send</button>\n    </form>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "React Hook Form is a popular library that makes forms shorter and faster. You do not need useState for every field. It keeps the values for you (using uncontrolled inputs),...",
        "whyItMatters": "Understanding React Hook Form (Intro) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m7-t9",
      "title": "7.9 Schema Validation with Zod (Intro)",
      "readTime": "5 min read",
      "summary": "Writing if checks everywhere gets messy. Zod lets you describe the shape of valid data once, in a schema. Then Zod checks the data for you. name: z.string().min(2, \"Name must...",
      "analogy": null,
      "challengeGoal": "Master Schema Validation with Zod (Intro) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-9",
          "heading": "Schema Validation with Zod (Intro)",
          "body": "Writing if checks everywhere gets messy. Zod lets you describe the shape of valid data once, in a schema. Then Zod checks the data for you. name: z.string().min(2, \"Name must be at least 2 letters\"), email: z.string().email(\"Enter a valid email\"), age: z.number().min(18, \"You must be 18 or older\"), console.log(good.success); console.log(good.data); console.log(bad.success); Output (console): true { name: 'Riya', email: 'riya@mail.com', age: 25 } false [ 'name: Name must be at least 2 letters', 'email: Enter a valid email', 'age: You must be 18 or older' ] safeParse() never crashes. It returns an object: success is true or false, then data (when valid) or error (when not). The second text in each rule, like \"Enter a valid email\", is your own error message. Numbers from forms are text Form inputs always give strings, even type=\"number\". Use z.coerce.number() to turn the text into a number first. age: z.coerce.number().min(18, \"You must be 18 or older\"), console.log(schema.safeParse({ age: \"25\" }).data); console.log(schema.safeParse({ age: \"15\" }).error.issues[0].message); Output...",
          "codeTitle": "SchemaValidationwithZo.jsx",
          "code": "Install it: npm install zod\nimport { z } from \"zod\";\nconst schema = z.object({\n});\nconst good = schema.safeParse({ name: \"Riya\", email: \"riya@mail.com\", age: 25 });\nconst bad = schema.safeParse({ name: \"R\", email: \"nope\", age: 15 });\nconsole.log(bad.error.issues.map((i) => i.path.join(\".\") + \": \" + i.message));\nconst schema = z.object({\n});\nconst schema = z\n  })\n  .refine((d) => d.password === d.confirm, {\n  });\nconst result = schema.safeParse({ password: \"secret1\", confirm: \"secret2\" });\nconsole.log(result.error.issues.map((i) => i.path + \": \" + i.message));\nInstall the bridge: npm install @hookform/resolvers. Then give your schema to useForm with\nimport { useForm } from \"react-hook-form\";\nimport { zodResolver } from \"@hookform/resolvers/zod\";\nimport { z } from \"zod\";\nconst schema = z.object({\n});\nfunction LoginForm() {\n  const {\n  } = useForm({ resolver: zodResolver(schema) });\n  return (\n    <form onSubmit={handleSubmit((data) => console.log(data))}>\n      <input {...register(\"email\")} />\n      <input type=\"password\" {...register(\"password\")} />\n      <button type=\"submit\">Log in</button>\n    </form>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Writing if checks everywhere gets messy. Zod lets you describe the shape of valid data once, in a schema. Then Zod checks the data for you. name: z.string().min(2, \"Name must...",
        "whyItMatters": "Understanding Schema Validation with Zod (Intro) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m7-q1",
      "type": "Predict Output",
      "difficulty": "Easy",
      "prompt": "Which property holds a checkbox's boolean value in `onChange`?",
      "options": [
        "e.target.value",
        "e.target.checked",
        "e.target.selected",
        "e.target.bool"
      ],
      "correctIndex": 1,
      "hint": "Text inputs use value; checkboxes use checked.",
      "answer": "e.target.checked"
    }
  ],
  "interviewQs": [
    {
      "id": "m7-iq1",
      "q": "Controlled vs Uncontrolled Components?",
      "a": "Controlled inputs are driven by React state (`value` + `onChange`); uncontrolled inputs are driven by the DOM (`defaultValue` + `useRef`)."
    }
  ],
  "miniProjects": [
    {
      "id": "m7-proj1",
      "title": "Sign Up Form Built 3 Ways",
      "difficulty": "Intermediate",
      "description": "Build the same Sign Up form using plain useState, React Hook Form, and React Hook Form + Zod.",
      "steps": [
        "Version 1: useState + single [name] handler",
        "Version 2: React Hook Form register() & handleSubmit()",
        "Version 3: Zod schema with .refine() password match"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "[name]: type === 'checkbox' ? checked : value",
      "note": "Single multi-input handler"
    },
    {
      "item": "e.target.files[0]",
      "note": "File input access"
    },
    {
      "item": "z.coerce.number()",
      "note": "Zod number coercion"
    }
  ]
};
