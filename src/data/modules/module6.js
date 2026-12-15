// Module 6 course content with topic-specific learning guides.
export const module6 = {
  "id": "m6",
  "number": 6,
  "shortTitle": "Lists & Keys",
  "title": "Module 6: Lists & Keys in React",
  "level": "Intermediate",
  "sourcePdf": "6.pdf",
  "topics": [
    {
      "id": "m6-t1",
      "title": "6.1 Rendering Lists with map()",
      "readTime": "5 min read",
      "summary": "map() is a normal JavaScript array method. It goes through every item and gives you back a new array. console.log(doubled); Output: [ 2, 4, 6 ] React can show an array of...",
      "analogy": {
        "title": "The Teacher Name-Tag Analogy",
        "text": "Tracking students by seat number (index) breaks when Seat #1 leaves. Permanent ID name-tags (key={item.id}) let React track every row's state accurately."
      },
      "challengeGoal": "Master Rendering Lists with map() and test your knowledge in the End-of-Module Questions.",
      "playground": {
        "title": "Interactive Playground: Lists & Keys",
        "fileName": "TaskList.jsx",
        "demoType": "lists-keys",
        "starterCode": "const numbers = [1, 2, 3];\nconst doubled = numbers.map((n) => n * 2);\nfunction FruitList() {\n  const fruits = [\"Apple\", \"Banana\", \"Mango\"];\n  return (\n      {fruits.map((fruit) => (\n    </ul>\n  );\n}\n* Apple\n* Banana\n* Mango\nconst products = [\n];\n  {products.map((product) => (\n    </li>\n</ul>\n* Pen - Rs 10\n* Notebook - Rs 50\n* Bag - Rs 400\n// WRONG: nothing is returned, so the screen stays empty\n{products.map((p) => {\n})}\n// RIGHT (option 1): write return\n{products.map((p) => {\n  return <li key={p.id}>{p.name}</li>;\n})}\n// RIGHT (option 2): use round brackets ( ) instead of { }"
      },
      "sections": [
        {
          "id": "sec-1",
          "heading": "Rendering Lists with map()",
          "body": "map() is a normal JavaScript array method. It goes through every item and gives you back a new array. console.log(doubled); Output: [ 2, 4, 6 ] React can show an array of elements. So we use map() to turn data into JSX elements. <ul> <li key={fruit}>{fruit}</li> ))} Output (on screen): Do not worry about key yet. The next sections explain it. A list of objects Real data is often an array of objects. Use dot notation to show each value. React: Lists and Keys | Page 2 { id: 1, name: \"Pen\", price: 10 }, { id: 2, name: \"Notebook\", price: 50 }, { id: 3, name: \"Bag\", price: 400 }, <ul> <li key={product.id}> {product.name} - Rs {product.price} ))} Output (on screen): Beginner Mistake: Forgetting return If you use curly brackets { } after the arrow, you must write return. Otherwise nothing is shown, and there is no error. <li key={p.id}>{p.name}</li>; <li key={p.id}>{p.name}</li> ))}",
          "codeTitle": "RenderingListswithmap.jsx",
          "code": "const numbers = [1, 2, 3];\nconst doubled = numbers.map((n) => n * 2);\nfunction FruitList() {\n  const fruits = [\"Apple\", \"Banana\", \"Mango\"];\n  return (\n      {fruits.map((fruit) => (\n    </ul>\n  );\n}\n* Apple\n* Banana\n* Mango\nconst products = [\n];\n  {products.map((product) => (\n    </li>\n</ul>\n* Pen - Rs 10\n* Notebook - Rs 50\n* Bag - Rs 400\n// WRONG: nothing is returned, so the screen stays empty\n{products.map((p) => {\n})}\n// RIGHT (option 1): write return\n{products.map((p) => {\n  return <li key={p.id}>{p.name}</li>;\n})}\n// RIGHT (option 2): use round brackets ( ) instead of { }\n{products.map((p) => ("
        }
      ],
      "commonMistake": {
        "title": "Mutating state with sort() and using index keys",
        "brokenCode": "items.sort();\nitems.map((x, i) => <Row key={i} item={x} />);",
        "fixedCode": "const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));\nsorted.map(x => <Row key={x.id} item={x} />);"
      },
      "learningGuide": {
        "overview": "map() is a normal JavaScript array method. It goes through every item and gives you back a new array. console.log(doubled); Output: [ 2, 4, 6 ] React can show an array of...",
        "whyItMatters": "Understanding Rendering Lists with map() helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t2",
      "title": "6.2 Why Keys Matter",
      "readTime": "5 min read",
      "summary": "A key is a special prop that gives each list item a unique ID. React uses it to remember which item is which. Real-life example: A teacher has 3 students, and each wears a...",
      "analogy": null,
      "challengeGoal": "Master Why Keys Matter and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-2",
          "heading": "Why Keys Matter",
          "body": "A key is a special prop that gives each list item a unique ID. React uses it to remember which item is which. Real-life example: A teacher has 3 students, and each wears a name tag. If one student leaves, the teacher knows exactly who left. Without name tags, the teacher can only say \"first, second, third\", and may think the wrong student left. Keys are the name tags of your list. When the list changes (an item is added, removed or moved), React compares the old list and the new React: Lists and Keys | Page 3 Benefit What it means Update correctly Only the changed items are updated, not the whole list Stay fast Items that did not change are left alone Keep state safe Each item keeps its own state (like a typed text or a toggle) What happens if you forget the key? React shows a warning in the browser console (press F12): <ul> <li>{fruit}</li> // no key! ))} Console: Warning: Each child in a list should have a unique \"key\" prop. How to write a key Put key on the outermost element inside map(). The key is not shown on the screen. <li key={item.id}>{item.name}</li> ))}",
          "codeTitle": "WhyKeysMatter.jsx",
          "code": "list using the keys. Good keys let React:\n  {fruits.map((fruit) => (\n</ul>\n{items.map((item) => ("
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A key is a special prop that gives each list item a unique ID. React uses it to remember which item is which. Real-life example: A teacher has 3 students, and each wears a...",
        "whyItMatters": "Understanding Why Keys Matter helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t3",
      "title": "6.3 Choosing a Proper Key (id vs index)",
      "readTime": "5 min read",
      "summary": "A good key follows 3 rules: Rule Meaning Unique No two items in the same list share a key Stable The same item always has the same key Not random Never make a new key on...",
      "analogy": null,
      "challengeGoal": "Master Choosing a Proper Key (id vs index) and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-3",
          "heading": "Choosing a Proper Key (id vs index)",
          "body": "A good key follows 3 rules: Rule Meaning Unique No two items in the same list share a key Stable The same item always has the same key Not random Never make a new key on every render Good keys and bad keys Key Good? Why item.id from a database Best Unique and never changes A unique email or username Good Unique and stable crypto.randomUUID() when the item is created Good Made once, then stays the same index (position in the list) Careful Changes when items move or are deleted Math.random() while rendering Never New key every render, so everything resets React: Lists and Keys | Page 4 Why index can cause bugs Look at a list where each fruit has a Like button. Each Fruit keeps its own liked state. <li> {name}: {liked ? \"Liked\" : \"Not liked\"} { id: 1, name: \"Apple\" }, { id: 2, name: \"Banana\" }, { id: 3, name: \"Mango\" }, ]); <ul> <Fruit key={index} // try key={item.id} too name={item.name} /> ))} Try this: click Like on Apple, then click Delete on Apple. Result: key={index} -> Banana: Liked (BUG! Banana was never liked) Mango: Not liked key={item.id} -> Banana: Not liked (correct)...",
          "codeTitle": "ChoosingaProperKeyidvs.jsx",
          "code": "import { useState } from \"react\";\nfunction Fruit({ name, onDelete }) {\n  const [liked, setLiked] = useState(false);\n  return (\n      <button onClick={() => setLiked(!liked)}>Like</button>\n      <button onClick={onDelete}>Delete</button>\n    </li>\n  );\n}\nfunction App() {\n  const [items, setItems] = useState([\n  function deleteItem(id) {\n    setItems(items.filter((item) => item.id !== id));\n  }\n  return (\n      {items.map((item, index) => (\n          onDelete={() => deleteItem(item.id)}\n    </ul>\n  );\n}\nfunction addItem(text) {\n  const newItem = { id: crypto.randomUUID(), text: text };\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "A good key follows 3 rules: Rule Meaning Unique No two items in the same list share a key Stable The same item always has the same key Not random Never make a new key on...",
        "whyItMatters": "Understanding Choosing a Proper Key (id vs index) helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t4",
      "title": "6.4 Filtering Lists",
      "readTime": "5 min read",
      "summary": "filter() keeps only the items that pass a test and gives you a new array. The original array does not change. Then you use map() to show the result. { id: 1, name: \"Riya\",...",
      "analogy": null,
      "challengeGoal": "Master Filtering Lists and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-4",
          "heading": "Filtering Lists",
          "body": "filter() keeps only the items that pass a test and gives you a new array. The original array does not change. Then you use map() to show the result. { id: 1, name: \"Riya\", age: 25 }, { id: 2, name: \"Amit\", age: 30 }, { id: 3, name: \"Zoya\", age: 20 }, Output: [ 'Riya', 'Amit' ] Filtering in a component: a search box p.name.toLowerCase().includes(query.toLowerCase()) {visiblePeople.length === 0 && <p>No people found</p>} <ul> <li key={p.id}>{p.name}</li> ))} React: Lists and Keys | Page 6 You type Screen shows (nothing) Riya, Amit, Zoya ri Riya zz No people found Good habits: 1. Do not save the filtered list in state. Work it out while rendering from the full list and the query. 2. Keep using key={p.id} after filtering. The key belongs to the person, not to the position.",
          "codeTitle": "FilteringLists.jsx",
          "code": "const people = [\n];\nconst adults = people.filter((p) => p.age >= 25);\nconsole.log(adults.map((p) => p.name));\nfunction PeopleList() {\n  const [query, setQuery] = useState(\"\");\n  const visiblePeople = people.filter((p) =>\n  );\n  return (\n    <div>\n      <input value={query} onChange={(e) => setQuery(e.target.value)} />\n        {visiblePeople.map((p) => (\n      </ul>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "filter() keeps only the items that pass a test and gives you a new array. The original array does not change. Then you use map() to show the result. { id: 1, name: \"Riya\",...",
        "whyItMatters": "Understanding Filtering Lists helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t5",
      "title": "6.5 Sorting Lists",
      "readTime": "5 min read",
      "summary": "Sorting has two traps that every beginner meets. Trap 1: sort() changes the original array In React, you must never change state or props directly. So make a copy first,...",
      "analogy": null,
      "challengeGoal": "Master Sorting Lists and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-5",
          "heading": "Sorting Lists",
          "body": "Sorting has two traps that every beginner meets. Trap 1: sort() changes the original array In React, you must never change state or props directly. So make a copy first, using the spread operator [...array]. console.log(nums); console.log(nums2); console.log(right); Output: [ 1, 2, 3 ] [ 3, 1, 2 ] [ 1, 2, 3 ] Newer browsers also have toSorted(), which returns a sorted copy: nums.toSorted(). Trap 2: the default sort treats items as text console.log([...nums].sort()); // as text Output: [ 1, 10, 9 ] [ 1, 9, 10 ] [ 10, 9, 1 ] For numbers, always give sort() a compare function. For text, use localeCompare(), because the default puts capital letters first: React: Lists and Keys | Page 7 console.log([...names].sort()); Output: [ 'Riya', 'Zoya', 'amit' ] [ 'amit', 'Riya', 'Zoya' ] Sorting in a component sortBy === \"age\" ? a.age - b.age : a.name.localeCompare(b.name) <ul> <li key={p.id}>{p.name} ({p.age})</li> ))} Button clicked Screen shows Sort by name Amit (30), Riya (25), Zoya (20) Sort by age Zoya (20), Riya (25), Amit (30) Because each item has a stable key={p.id}, React simply...",
          "codeTitle": "SortingLists.jsx",
          "code": "const nums = [3, 1, 2];\nconst wrong = nums.sort();          // changes nums too!\nconst nums2 = [3, 1, 2];\nconst right = [...nums2].sort();    // sorts a COPY\nconst nums = [10, 9, 1];\nconsole.log([...nums].sort((a, b) => a - b)); // smallest first\nconsole.log([...nums].sort((a, b) => b - a)); // biggest first\nconst names = [\"Zoya\", \"amit\", \"Riya\"];\nconsole.log([...names].sort((a, b) => a.localeCompare(b)));\nfunction SortedPeople() {\n  const [sortBy, setSortBy] = useState(\"name\");\n  const sorted = [...people].sort((a, b) =>\n  );\n  return (\n    <div>\n      <button onClick={() => setSortBy(\"name\")}>Sort by name</button>\n      <button onClick={() => setSortBy(\"age\")}>Sort by age</button>\n        {sorted.map((p) => (\n      </ul>\n    </div>\n  );\n}\nconst result = people\n  .filter((p) => p.age >= 25)          // 1. keep some\n  .sort((a, b) => a.age - b.age);      // 2. sort them (filter made a copy)\n// then: result.map((p) => <li key={p.id}>{p.name}</li>)"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Sorting has two traps that every beginner meets. Trap 1: sort() changes the original array In React, you must never change state or props directly. So make a copy first,...",
        "whyItMatters": "Understanding Sorting Lists helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t6",
      "title": "6.6 Rendering Lists of Components",
      "readTime": "5 min read",
      "summary": "When each item has more than a line of JSX, make it its own component. Then map() creates one component for every data item. React: Lists and Keys | Page 8 <li> {name} - Rs...",
      "analogy": null,
      "challengeGoal": "Master Rendering Lists of Components and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-6",
          "heading": "Rendering Lists of Components",
          "body": "When each item has more than a line of JSX, make it its own component. Then map() creates one component for every data item. React: Lists and Keys | Page 8 <li> {name} - Rs {price} <ul> <ProductCard key={product.id} name={product.name} price={product.price} /> ))} Output (on screen): Important: The key goes on <ProductCard /> inside map(). It does not go on the <li> inside the ProductCard component. Shortcut: spread the props <ProductCard key={product.id} {...product} /> The key is not a prop React uses key itself. It is not passed to your component. If the child needs the id, send it with another name. <Card key=\"k1\" id=\"i1\" /> Output (on screen): undefined / i1 When each item has many elements: Fragment If each item returns several elements, wrap them in <Fragment> and put the key on it. The short form <>...</> cannot take a key. React: Lists and Keys | Page 9 <dl> <Fragment key={t.id}> <dt>{t.word}</dt> <dd>{t.meaning}</dd> ))}",
          "codeTitle": "RenderingListsofCompon.jsx",
          "code": "function ProductCard({ name, price }) {\n  return (\n    </li>\n  );\n}\nfunction ProductList({ products }) {\n  return (\n      {products.map((product) => (\n    </ul>\n  );\n}\n* Pen - Rs 10\n* Notebook - Rs 50\n* Bag - Rs 400\n// same as: name={product.name} price={product.price} id={product.id}\nfunction Card(props) {\n  return <p>{props.key} / {props.id}</p>;\n}\nimport { Fragment } from \"react\";\n  {terms.map((t) => (\n    </Fragment>\n</dl>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "When each item has more than a line of JSX, make it its own component. Then map() creates one component for every data item. React: Lists and Keys | Page 8 <li> {name} - Rs...",
        "whyItMatters": "Understanding Rendering Lists of Components helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t7",
      "title": "6.7 Common Key Mistakes",
      "readTime": "5 min read",
      "summary": "Mistake 1: No key at all Result: the console warning Each child in a list should have a unique \"key\" prop, and slower, less safe updates. Fix: add key={item.id}. Mistake 2:...",
      "analogy": null,
      "challengeGoal": "Master Common Key Mistakes and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-7",
          "heading": "Common Key Mistakes",
          "body": "Mistake 1: No key at all Result: the console warning Each child in a list should have a unique \"key\" prop, and slower, less safe updates. Fix: add key={item.id}. Mistake 2: Using index in a list that changes Result: items get the wrong state after delete, add or sort (see section 3). Fix: use a stable id. Mistake 3: Using a random key while rendering <ul> <li key={Math.random()}> // WRONG: new key every render <Counter /> ))} Every time the parent renders, every item gets a new key. React thinks they are all brand-new items, so it destroys and rebuilds them. The state is lost. Result: Click + twice -> Count: 2 Parent renders again -> Count: 0 (state was lost!) Fix: use an id that already exists, or make it once when the item is created. Mistake 4: Putting the key in the wrong place React: Lists and Keys | Page 10 Mistake 5: Duplicate keys <ul> Console: Warning: Encountered two children with the same key, `a`. Keys should be unique so that components maintain their identity across updates. Items with the same key can be duplicated or go missing. Fix: use a truly unique value, like...",
          "codeTitle": "CommonKeyMistakes.jsx",
          "code": "{items.map((item) => (\n    </li>\n</ul>\n// WRONG: key is inside the component, not on the item in map()\nfunction Item({ name }) {\n  return <li key={name}>{name}</li>;\n}\n{names.map((n) => <Item name={n} />)}      // warning: still no key here\n// RIGHT: key is on the component inside map()\n{names.map((n) => <Item key={n} name={n} />)}\nconst fruits = [\"a\", \"a\"];\n  {fruits.map((f) => <li key={f}>{f}</li>)}\n</ul>"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Mistake 1: No key at all Result: the console warning Each child in a list should have a unique \"key\" prop, and slower, less safe updates. Fix: add key={item.id}. Mistake 2:...",
        "whyItMatters": "Understanding Common Key Mistakes helps you connect this idea to the way React applications are structured, rendered, and maintained.",
        "studySteps": [
          "Read the lesson overview and identify the main idea.",
          "Study each example and explain what the code does before running it.",
          "Change one small part of the example and observe the result.",
          "Complete the three topic-specific questions, then revisit any concept you missed."
        ]
      }
    },
    {
      "id": "m6-t8",
      "title": "6.8 Using key to Reset Component State",
      "readTime": "5 min read",
      "summary": "Keys are not only for lists. You can put a key on any component. When the key changes, React throws away the old component and creates a fresh new one. A fresh component...",
      "analogy": null,
      "challengeGoal": "Master Using key to Reset Component State and test your knowledge in the End-of-Module Questions.",
      "playground": null,
      "sections": [
        {
          "id": "sec-8",
          "heading": "Using key to Reset Component State",
          "body": "Keys are not only for lists. You can put a key on any component. When the key changes, React throws away the old component and creates a fresh new one. A fresh component starts with brand-new state. This is a neat way to reset a component, without writing any reset code. <p>Count: {count}</p> Switch user <p>{user}</p> <Counter key={user} /> {/* try it with and without the key */} Try this: click + three times, then click Switch user. React: Lists and Keys | Page 11 Result: Before switching: Riya Count: 3 After switching: without the key -> Amit Count: 3 (old count is kept) with key={user} -> Amit Count: 0 (fresh start) Real uses: an edit form when you pick a different user, a chat box when you open a different contact, or a video player when you choose a different video. Use it wisely: It is perfect for \"start fresh when this ID changes\". Do not use it to hide other problems in your code. React: Lists and Keys | Page 12",
          "codeTitle": "UsingkeytoResetCompone.jsx",
          "code": "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <button onClick={() => setCount(count + 1)}>+</button>\n    </div>\n  );\n}\nfunction Profile() {\n  const [user, setUser] = useState(\"Riya\");\n  return (\n    <div>\n      <button onClick={() => setUser(user === \"Riya\" ? \"Amit\" : \"Riya\")}>\n      </button>\n    </div>\n  );\n}"
        }
      ],
      "commonMistake": null,
      "learningGuide": {
        "overview": "Keys are not only for lists. You can put a key on any component. When the key changes, React throws away the old component and creates a fresh new one. A fresh component...",
        "whyItMatters": "Understanding Using key to Reset Component State helps you connect this idea to the way React applications are structured, rendered, and maintained.",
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
      "id": "m6-q1",
      "type": "Fix the Bug",
      "difficulty": "Medium",
      "prompt": "Why does `items.map(x => { <li key={x.id}>{x.name}</li> })` render nothing?",
      "options": [
        "Wrong key",
        "Curly braces {} need an explicit return (or use ())",
        "map doesn't return JSX",
        "Need forEach"
      ],
      "correctIndex": 1,
      "hint": "In arrow functions, `{ ... }` is a block body, not implicit return.",
      "answer": "Use parentheses `items.map(x => (<li key={x.id}>{x.name}</li>))` or add `return`."
    }
  ],
  "interviewQs": [
    {
      "id": "m6-iq1",
      "q": "Why avoid array index as key?",
      "a": "Reordering or deleting items shifts indices, causing React to mix up component state across rows."
    }
  ],
  "miniProjects": [
    {
      "id": "m6-proj1",
      "title": "Searchable & Sortable Course List",
      "difficulty": "Intermediate",
      "description": "Filter, sort without mutation, and delete items safely with crypto.randomUUID() keys.",
      "steps": [
        "Use crypto.randomUUID() for IDs",
        "Filter with search state",
        "Sort copy via [...arr].sort()",
        "Delete row 1 and verify remaining state stays intact"
      ]
    }
  ],
  "cheatSheet": [
    {
      "item": "key={item.id}",
      "note": "Stable unique ID key"
    },
    {
      "item": "[...arr].sort((a,b) => a - b)",
      "note": "Non-mutating numeric sort"
    },
    {
      "item": "<Fragment key={id}>",
      "note": "Key on Fragment for sibling nodes"
    }
  ]
};
