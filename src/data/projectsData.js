// 30 Module-Wise Projects (Low, Medium, High for every Module 0–9)
// Each project includes full Asset-Management-System-style Task PDF specifications.
export const PROJECTS_DATA = [
  {
    "id": "m0-proj-low",
    "moduleId": "m0",
    "moduleNumber": 0,
    "moduleTitle": "Module 0: Getting Started & ES6+",
    "level": "Low",
    "title": "Vite Starter Portfolio Card",
    "description": "Set up a fresh Vite React project and render a personal bio card using ES6 destructuring and template literals.",
    "steps": [
      "Run npm create vite@latest and clean starter files",
      "Store your bio object with optional chaining (?.) and nullish coalescing (??)",
      "Render name, city, and skills cleanly in App.jsx",
      "Verify hot reload works with npm run dev"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Vite)"
    ],
    "objective": "Develop a Vite Starter Portfolio Card (Low Level) using Module 0: Getting Started & ES6+ concepts to set up a fresh Vite React project and render a personal bio card using ES6 destructuring and template literals.",
    "problemStatement": "PixelCraft Studio needs a modern, user-friendly React web application to streamline vite starter portfolio card workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages profile data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Profile Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Profile ID (Auto Generate)",
      "Full Name",
      "Role / Headline",
      "City & State",
      "Email Address",
      "Primary Skills (Array)",
      "Years of Experience",
      "Availability Status"
    ],
    "categories": [
      "Frontend Developer",
      "UI/UX Designer",
      "Full-Stack Learner",
      "Student Portfolio",
      "Freelancer"
    ],
    "statuses": [
      "Available for Work",
      "Open to Internships",
      "Busy on Project",
      "Inactive"
    ],
    "functionalRequirements": [
      {
        "heading": "Profile Management",
        "items": [
          "Add new Profile entry cleanly via React state",
          "Update and edit existing Profile details",
          "Delete or remove Profile with confirmation",
          "Search Profile by ID or Title",
          "Display all Profile records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Run npm create vite@latest and clean starter files",
          "Store your bio object with optional chaining (?.) and nullish coalescing (??)",
          "Render name, city, and skills cleanly in App.jsx",
          "Verify hot reload works with npm run dev"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Profile Count",
          "Active / Available Profile Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Profile ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Profile Name / Title is required and cannot be empty.",
      "Profile ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Profile data automatically in browser localStorage",
      "Export Profile records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m0-proj-medium",
    "moduleId": "m0",
    "moduleNumber": 0,
    "moduleTitle": "Module 0: Getting Started & ES6+",
    "level": "Medium",
    "title": "ES6+ Product Price & Filter Dashboard",
    "description": "Build an interactive product catalog using map(), filter(), and reduce() with live category filters and rupee totals.",
    "steps": [
      "Create a 10-item products array with ₹ prices and inStock flags",
      "Add All / In-Stock / Under ₹2000 filter buttons",
      "Calculate filtered total inventory value with reduce()",
      "Handle missing descriptions safely using ?? 'No description'"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Vite)"
    ],
    "objective": "Develop a ES6+ Product Price & Filter Dashboard (Medium Level) using Module 0: Getting Started & ES6+ concepts to build an interactive product catalog using map(), filter(), and reduce() with live category filters and rupee totals.",
    "problemStatement": "UrbanKart Retail needs a modern, user-friendly React web application to streamline es6+ product price & filter dashboard workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages product data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Product Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Product ID (Auto Generate)",
      "Product Name",
      "SKU Code",
      "Category",
      "Brand",
      "Price (INR)",
      "Stock Quantity",
      "Discount (%)",
      "Description (Optional)",
      "Availability Status"
    ],
    "categories": [
      "Electronics",
      "Accessories",
      "Keyboards",
      "Monitors",
      "Audio",
      "Desk Setup"
    ],
    "statuses": [
      "In Stock",
      "Low Stock",
      "Out of Stock",
      "Discontinued"
    ],
    "functionalRequirements": [
      {
        "heading": "Product Management",
        "items": [
          "Add new Product entry cleanly via React state",
          "Update and edit existing Product details",
          "Delete or remove Product with confirmation",
          "Search Product by ID or Title",
          "Display all Product records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Create a 10-item products array with ₹ prices and inStock flags",
          "Add All / In-Stock / Under ₹2000 filter buttons",
          "Calculate filtered total inventory value with reduce()",
          "Handle missing descriptions safely using ?? 'No description'"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Product Count",
          "Active / Available Product Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Product ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Product Name / Title is required and cannot be empty.",
      "Product ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Product data automatically in browser localStorage",
      "Export Product records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m0-proj-high",
    "moduleId": "m0",
    "moduleNumber": 0,
    "moduleTitle": "Module 0: Getting Started & ES6+",
    "level": "High",
    "title": "Async Live API Explorer with Error Recovery",
    "description": "Fetch real product/user data with async/await + fetch(), handle loading/error states, search, and retry button.",
    "steps": [
      "Fetch live JSON data from a public REST API with try...catch",
      "Build Loading skeleton, Error banner with Retry button, and Success grid",
      "Transform API records using destructuring and map()",
      "Add client-side sorting and search filtering"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Vite)"
    ],
    "objective": "Develop a Async Live API Explorer with Error Recovery (High Level) using Module 0: Getting Started & ES6+ concepts to fetch real product/user data with async/await + fetch(), handle loading/error states, search, and retry button.",
    "problemStatement": "NovaData Analytics needs a modern, user-friendly React web application to streamline async live api explorer with error recovery workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages api record data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "API Record Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Record ID (Auto Generate)",
      "Endpoint Name",
      "Resource Title",
      "Category",
      "Response Status",
      "Latency (ms)",
      "Last Fetched At",
      "Retry Count",
      "Cache Status"
    ],
    "categories": [
      "Users API",
      "Products API",
      "Posts API",
      "Orders API",
      "Analytics Feed"
    ],
    "statuses": [
      "Success",
      "Loading",
      "Error",
      "Retrying",
      "Cached"
    ],
    "functionalRequirements": [
      {
        "heading": "API Record Management",
        "items": [
          "Add new API Record entry cleanly via React state",
          "Update and edit existing API Record details",
          "Delete or remove API Record with confirmation",
          "Search API Record by ID or Title",
          "Display all API Record records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Fetch live JSON data from a public REST API with try...catch",
          "Build Loading skeleton, Error banner with Retry button, and Success grid",
          "Transform API records using destructuring and map()",
          "Add client-side sorting and search filtering"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total API Record Count",
          "Active / Available API Record Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by API Record ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary API Record Name / Title is required and cannot be empty.",
      "API Record ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all API Record data automatically in browser localStorage",
      "Export API Record records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m1-proj-low",
    "moduleId": "m1",
    "moduleNumber": 1,
    "moduleTitle": "Module 1: JSX Fundamentals",
    "level": "Low",
    "title": "Student Profile Card",
    "description": "Create a clean Student Profile Card displaying photo, name, roll number, college, and Pass/Distinction badge using JSX.",
    "steps": [
      "Use a single root React Fragment (<>...</>)",
      "Embed dynamic student properties with {} expressions",
      "Apply camelCase inline styles (style={{ borderLeft: '4px solid #0D6E5C' }})",
      "Properly self-close <img /> and <hr /> tags"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (JSX)"
    ],
    "objective": "Develop a Student Profile Card (Low Level) using Module 1: JSX Fundamentals concepts to create a clean Student Profile Card displaying photo, name, roll number, college, and Pass/Distinction badge using JSX.",
    "problemStatement": "BrightFuture Institute needs a modern, user-friendly React web application to streamline student profile card workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages student profile data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Student Profile Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Student ID (Auto Generate)",
      "Full Name",
      "Roll Number",
      "College / Department",
      "Semester",
      "Percentage Score",
      "Profile Photo URL",
      "Result Grade"
    ],
    "categories": [
      "Computer Science",
      "Information Technology",
      "Electronics",
      "Mechanical",
      "BCA / MCA"
    ],
    "statuses": [
      "Distinction",
      "First Class",
      "Pass",
      "Needs Improvement"
    ],
    "functionalRequirements": [
      {
        "heading": "Student Profile Management",
        "items": [
          "Add new Student Profile entry cleanly via React state",
          "Update and edit existing Student Profile details",
          "Delete or remove Student Profile with confirmation",
          "Search Student Profile by ID or Title",
          "Display all Student Profile records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Use a single root React Fragment (<>...</>)",
          "Embed dynamic student properties with {} expressions",
          "Apply camelCase inline styles (style={{ borderLeft: '4px solid #0D6E5C' }})",
          "Properly self-close <img /> and <hr /> tags"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Student Profile Count",
          "Active / Available Student Profile Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Student Profile ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Student Profile Name / Title is required and cannot be empty.",
      "Student Profile ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Student Profile data automatically in browser localStorage",
      "Export Student Profile records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m1-proj-medium",
    "moduleId": "m1",
    "moduleNumber": 1,
    "moduleTitle": "Module 1: JSX Fundamentals",
    "level": "Medium",
    "title": "Dynamic Invoice & Bill Preview",
    "description": "Render a formatted Indian GST invoice preview in JSX with dynamic line items, calculated tax, and conditional Paid/Unpaid stamp.",
    "steps": [
      "Calculate subtotal, 18% GST, and grand total using JS expressions",
      "Use className and htmlFor properly with zero React console warnings",
      "Add JSX comments documenting each invoice section",
      "Conditionally style the status badge based on isPaid"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (JSX)"
    ],
    "objective": "Develop a Dynamic Invoice & Bill Preview (Medium Level) using Module 1: JSX Fundamentals concepts to render a formatted Indian GST invoice preview in JSX with dynamic line items, calculated tax, and conditional Paid/Unpaid stamp.",
    "problemStatement": "FinEdge Billing Solutions needs a modern, user-friendly React web application to streamline dynamic invoice & bill preview workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages invoice data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Invoice Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Invoice Number (Auto Generate)",
      "Client Name",
      "Client GSTIN",
      "Invoice Date",
      "Due Date",
      "Line Item Description",
      "Quantity",
      "Unit Price (INR)",
      "GST Rate (%)",
      "Payment Status"
    ],
    "categories": [
      "Software Development",
      "UI/UX Design",
      "Cloud Hosting",
      "Consulting",
      "Maintenance"
    ],
    "statuses": [
      "Paid",
      "Unpaid",
      "Partially Paid",
      "Overdue"
    ],
    "functionalRequirements": [
      {
        "heading": "Invoice Management",
        "items": [
          "Add new Invoice entry cleanly via React state",
          "Update and edit existing Invoice details",
          "Delete or remove Invoice with confirmation",
          "Search Invoice by ID or Title",
          "Display all Invoice records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Calculate subtotal, 18% GST, and grand total using JS expressions",
          "Use className and htmlFor properly with zero React console warnings",
          "Add JSX comments documenting each invoice section",
          "Conditionally style the status badge based on isPaid"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Invoice Count",
          "Active / Available Invoice Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Invoice ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Invoice Name / Title is required and cannot be empty.",
      "Invoice ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Invoice data automatically in browser localStorage",
      "Export Invoice records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m1-proj-high",
    "moduleId": "m1",
    "moduleNumber": 1,
    "moduleTitle": "Module 1: JSX Fundamentals",
    "level": "High",
    "title": "Interactive Resume Builder Preview",
    "description": "Build a multi-section JSX resume preview supporting arrays of skills, experience objects, and dynamic theme accent colors.",
    "steps": [
      "Render nested objects and arrays cleanly inside JSX",
      "Use <React.Fragment> where sibling nodes are grouped",
      "Apply dynamic style objects for user-selected accent colors",
      "Audit code to eliminate all 5 common JSX mistakes"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (JSX)"
    ],
    "objective": "Develop a Interactive Resume Builder Preview (High Level) using Module 1: JSX Fundamentals concepts to build a multi-section JSX resume preview supporting arrays of skills, experience objects, and dynamic theme accent colors.",
    "problemStatement": "CareerForge Labs needs a modern, user-friendly React web application to streamline interactive resume builder preview workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages resume profile data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Resume Profile Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Resume ID (Auto Generate)",
      "Candidate Name",
      "Job Title",
      "Summary Bio",
      "Email & Phone",
      "Skills List",
      "Work Experience Entries",
      "Education History",
      "Accent Theme Color",
      "Publication Status"
    ],
    "categories": [
      "Fresher",
      "Frontend Engineer",
      "React Developer",
      "Full-Stack Developer",
      "Intern"
    ],
    "statuses": [
      "Draft",
      "Ready to Export",
      "Published",
      "Archived"
    ],
    "functionalRequirements": [
      {
        "heading": "Resume Profile Management",
        "items": [
          "Add new Resume Profile entry cleanly via React state",
          "Update and edit existing Resume Profile details",
          "Delete or remove Resume Profile with confirmation",
          "Search Resume Profile by ID or Title",
          "Display all Resume Profile records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Render nested objects and arrays cleanly inside JSX",
          "Use <React.Fragment> where sibling nodes are grouped",
          "Apply dynamic style objects for user-selected accent colors",
          "Audit code to eliminate all 5 common JSX mistakes"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Resume Profile Count",
          "Active / Available Resume Profile Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Resume Profile ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Resume Profile Name / Title is required and cannot be empty.",
      "Resume Profile ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Resume Profile data automatically in browser localStorage",
      "Export Resume Profile records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m2-proj-low",
    "moduleId": "m2",
    "moduleNumber": 2,
    "moduleTitle": "Module 2: Components & Props",
    "level": "Low",
    "title": "Reusable Alert & Badge Component Kit",
    "description": "Create reusable Button, Badge, and AlertBox components accepting variant, label, and default props.",
    "steps": [
      "Use PascalCase names for every component",
      "Destructure props with clean ES6 default values",
      "Support children prop inside AlertBox",
      "Verify props are never mutated inside children"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Components & Props)"
    ],
    "objective": "Develop a Reusable Alert & Badge Component Kit (Low Level) using Module 2: Components & Props concepts to create reusable Button, Badge, and AlertBox components accepting variant, label, and default props.",
    "problemStatement": "CraftUI Systems needs a modern, user-friendly React web application to streamline reusable alert & badge component kit workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages ui component data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "UI Component Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Component ID (Auto Generate)",
      "Component Name",
      "Variant (Primary/Success/Warning/Danger)",
      "Label Text",
      "Size (SM/MD/LG)",
      "Icon (Optional)",
      "Dismissible Flag",
      "Component State"
    ],
    "categories": [
      "Buttons",
      "Status Badges",
      "Alert Boxes",
      "Info Banners",
      "Action Pills"
    ],
    "statuses": [
      "Default",
      "Hover",
      "Active",
      "Disabled"
    ],
    "functionalRequirements": [
      {
        "heading": "UI Component Management",
        "items": [
          "Add new UI Component entry cleanly via React state",
          "Update and edit existing UI Component details",
          "Delete or remove UI Component with confirmation",
          "Search UI Component by ID or Title",
          "Display all UI Component records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Use PascalCase names for every component",
          "Destructure props with clean ES6 default values",
          "Support children prop inside AlertBox",
          "Verify props are never mutated inside children"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total UI Component Count",
          "Active / Available UI Component Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by UI Component ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary UI Component Name / Title is required and cannot be empty.",
      "UI Component ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all UI Component data automatically in browser localStorage",
      "Export UI Component records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m2-proj-medium",
    "moduleId": "m2",
    "moduleNumber": 2,
    "moduleTitle": "Module 2: Components & Props",
    "level": "Medium",
    "title": "Student Management UI (5+ Cards)",
    "description": "Build a Student Directory displaying 5+ StudentCard components inside a CardWrapper layout with click callbacks.",
    "steps": [
      "Build CardWrapper using props.children",
      "Pass all prop types: string, number, boolean, array, object, and callback function",
      "Clicking 'View Profile' sends student.id back to parent via callback prop",
      "Highlight the selected student card cleanly"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Components & Props)"
    ],
    "objective": "Develop a Student Management UI (5+ Cards) (Medium Level) using Module 2: Components & Props concepts to build a Student Directory displaying 5+ StudentCard components inside a CardWrapper layout with click callbacks.",
    "problemStatement": "EduTrack Academy needs a modern, user-friendly React web application to streamline student management ui (5+ cards) workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages student record data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Student Record Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Student ID (Auto Generate)",
      "Student Name",
      "Batch Code",
      "Course Track",
      "Email Address",
      "Attendance (%)",
      "Mentor Name",
      "Enrollment Status"
    ],
    "categories": [
      "React Track",
      "JavaScript Core",
      "Full-Stack Web",
      "UI Engineering",
      "Placement Prep"
    ],
    "statuses": [
      "Active",
      "Completed",
      "On Hold",
      "Graduated"
    ],
    "functionalRequirements": [
      {
        "heading": "Student Record Management",
        "items": [
          "Add new Student Record entry cleanly via React state",
          "Update and edit existing Student Record details",
          "Delete or remove Student Record with confirmation",
          "Search Student Record by ID or Title",
          "Display all Student Record records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Build CardWrapper using props.children",
          "Pass all prop types: string, number, boolean, array, object, and callback function",
          "Clicking 'View Profile' sends student.id back to parent via callback prop",
          "Highlight the selected student card cleanly"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Student Record Count",
          "Active / Available Student Record Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Student Record ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Student Record Name / Title is required and cannot be empty.",
      "Student Record ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Student Record data automatically in browser localStorage",
      "Export Student Record records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m2-proj-high",
    "moduleId": "m2",
    "moduleNumber": 2,
    "moduleTitle": "Module 2: Components & Props",
    "level": "High",
    "title": "Multi-Tier E-Commerce Product Grid & Quick Drawer",
    "description": "Architect a modular store UI with Navbar, FilterBar, ProductGrid, ProductCard, and QuickViewModal via clean component composition.",
    "steps": [
      "Avoid Prop Drilling by composing layout slots with children",
      "Pass add-to-cart callback with arguments from ProductCard to App",
      "Keep one-way data flow strict across 5+ nested components",
      "Add runtime prop checks or clear default fallbacks"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Components & Props)"
    ],
    "objective": "Develop a Multi-Tier E-Commerce Product Grid & Quick Drawer (High Level) using Module 2: Components & Props concepts to architect a modular store UI with Navbar, FilterBar, ProductGrid, ProductCard, and QuickViewModal via clean component composition.",
    "problemStatement": "ShopSphere Commerce needs a modern, user-friendly React web application to streamline multi-tier e-commerce product grid & quick drawer workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages store product data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Store Product Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Product ID (Auto Generate)",
      "Product Title",
      "Brand Name",
      "Category",
      "Price (INR)",
      "Rating (1-5)",
      "Stock Count",
      "Thumbnail Image",
      "Quick View Summary",
      "Listing Status"
    ],
    "categories": [
      "Laptops",
      "Headphones",
      "Smartwatches",
      "Keyboards",
      "Monitors",
      "Accessories"
    ],
    "statuses": [
      "Active Listing",
      "Featured",
      "Low Inventory",
      "Sold Out"
    ],
    "functionalRequirements": [
      {
        "heading": "Store Product Management",
        "items": [
          "Add new Store Product entry cleanly via React state",
          "Update and edit existing Store Product details",
          "Delete or remove Store Product with confirmation",
          "Search Store Product by ID or Title",
          "Display all Store Product records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Avoid Prop Drilling by composing layout slots with children",
          "Pass add-to-cart callback with arguments from ProductCard to App",
          "Keep one-way data flow strict across 5+ nested components",
          "Add runtime prop checks or clear default fallbacks"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Store Product Count",
          "Active / Available Store Product Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Store Product ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Store Product Name / Title is required and cannot be empty.",
      "Store Product ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Store Product data automatically in browser localStorage",
      "Export Store Product records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m3-proj-low",
    "moduleId": "m3",
    "moduleNumber": 3,
    "moduleTitle": "Module 3: State & useState",
    "level": "Low",
    "title": "Smart Counter & Step Controller",
    "description": "Build a Counter supporting +1, +3 (functional updates), -1, custom step size, and Reset without stale state bugs.",
    "steps": [
      "Use functional updates setCount(prev => prev + 1)",
      "Prevent count from dropping below 0",
      "Allow changing step size (1, 5, 10)",
      "Display update history log"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useState & Derived State)"
    ],
    "objective": "Develop a Smart Counter & Step Controller (Low Level) using Module 3: State & useState concepts to build a Counter supporting +1, +3 (functional updates), -1, custom step size, and Reset without stale state bugs.",
    "problemStatement": "PulseMetrics Tools needs a modern, user-friendly React web application to streamline smart counter & step controller workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages counter session data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Counter Session Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Session ID (Auto Generate)",
      "Counter Label",
      "Current Count",
      "Step Increment Size",
      "Minimum Limit",
      "Maximum Limit",
      "Last Action Type",
      "Session Status"
    ],
    "categories": [
      "Inventory Tally",
      "Visitor Count",
      "Workout Reps",
      "Queue Ticket",
      "Custom Counter"
    ],
    "statuses": [
      "Running",
      "At Limit",
      "Reset",
      "Paused"
    ],
    "functionalRequirements": [
      {
        "heading": "Counter Session Management",
        "items": [
          "Add new Counter Session entry cleanly via React state",
          "Update and edit existing Counter Session details",
          "Delete or remove Counter Session with confirmation",
          "Search Counter Session by ID or Title",
          "Display all Counter Session records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Use functional updates setCount(prev => prev + 1)",
          "Prevent count from dropping below 0",
          "Allow changing step size (1, 5, 10)",
          "Display update history log"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Counter Session Count",
          "Active / Available Counter Session Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Counter Session ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Counter Session Name / Title is required and cannot be empty.",
      "Counter Session ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Counter Session data automatically in browser localStorage",
      "Export Counter Session records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m3-proj-medium",
    "moduleId": "m3",
    "moduleNumber": 3,
    "moduleTitle": "Module 3: State & useState",
    "level": "Medium",
    "title": "Interactive Product Cart",
    "description": "Build a full shopping cart with Add to Cart, + / - quantity buttons, Remove item, and derived subtotal + GST calculation.",
    "steps": [
      "Manage cart as an immutable array of { id, name, price, qty }",
      "Update quantity cleanly using map() and remove with filter()",
      "Calculate itemCount, subtotal, and grandTotal as derived state (no extra useState)",
      "Add empty-cart illustration state"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useState & Derived State)"
    ],
    "objective": "Develop a Interactive Product Cart (Medium Level) using Module 3: State & useState concepts to build a full shopping cart with Add to Cart, + / - quantity buttons, Remove item, and derived subtotal + GST calculation.",
    "problemStatement": "QuickBasket Mart needs a modern, user-friendly React web application to streamline interactive product cart workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages cart item data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Cart Item Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Cart Item ID (Auto Generate)",
      "Product Name",
      "Product Code",
      "Category",
      "Unit Price (INR)",
      "Quantity",
      "GST Rate (%)",
      "Coupon Code (Optional)",
      "Item Status"
    ],
    "categories": [
      "Groceries",
      "Electronics",
      "Books",
      "Home Essentials",
      "Stationery"
    ],
    "statuses": [
      "In Cart",
      "Saved for Later",
      "Out of Stock",
      "Checked Out"
    ],
    "functionalRequirements": [
      {
        "heading": "Cart Item Management",
        "items": [
          "Add new Cart Item entry cleanly via React state",
          "Update and edit existing Cart Item details",
          "Delete or remove Cart Item with confirmation",
          "Search Cart Item by ID or Title",
          "Display all Cart Item records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Manage cart as an immutable array of { id, name, price, qty }",
          "Update quantity cleanly using map() and remove with filter()",
          "Calculate itemCount, subtotal, and grandTotal as derived state (no extra useState)",
          "Add empty-cart illustration state"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Cart Item Count",
          "Active / Available Cart Item Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Cart Item ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Cart Item Name / Title is required and cannot be empty.",
      "Cart Item ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Cart Item data automatically in browser localStorage",
      "Export Cart Item records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m3-proj-high",
    "moduleId": "m3",
    "moduleNumber": 3,
    "moduleTitle": "Module 3: State & useState",
    "level": "High",
    "title": "Multi-Currency Converter & Expense Tracker (Lifted State)",
    "description": "Lift state between synced currency/temperature inputs and build a full Expense Tracker with lazy localStorage initialization.",
    "steps": [
      "Initialize expenses via lazy initial state useState(() => load())",
      "Support adding, editing, and deleting expenses immutably",
      "Lift filter and currency state to parent so summary & list stay synced",
      "Verify zero stale-closure bugs during rapid updates"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useState & Derived State)"
    ],
    "objective": "Develop a Multi-Currency Converter & Expense Tracker (Lifted State) (High Level) using Module 3: State & useState concepts to lift state between synced currency/temperature inputs and build a full Expense Tracker with lazy localStorage initialization.",
    "problemStatement": "LedgerFlow Finance needs a modern, user-friendly React web application to streamline multi-currency converter & expense tracker (lifted state) workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages expense & conversion data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Expense & Conversion Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Transaction ID (Auto Generate)",
      "Title / Description",
      "Category",
      "Amount",
      "Currency (INR/USD/EUR)",
      "Transaction Date",
      "Payment Mode",
      "Notes (Optional)",
      "Approval Status"
    ],
    "categories": [
      "Food & Dining",
      "Travel",
      "Software Subscriptions",
      "Office Supplies",
      "Utilities",
      "Salary / Income"
    ],
    "statuses": [
      "Recorded",
      "Pending Review",
      "Reimbursed",
      "Flagged"
    ],
    "functionalRequirements": [
      {
        "heading": "Expense & Conversion Management",
        "items": [
          "Add new Expense & Conversion entry cleanly via React state",
          "Update and edit existing Expense & Conversion details",
          "Delete or remove Expense & Conversion with confirmation",
          "Search Expense & Conversion by ID or Title",
          "Display all Expense & Conversion records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Initialize expenses via lazy initial state useState(() => load())",
          "Support adding, editing, and deleting expenses immutably",
          "Lift filter and currency state to parent so summary & list stay synced",
          "Verify zero stale-closure bugs during rapid updates"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Expense & Conversion Count",
          "Active / Available Expense & Conversion Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Expense & Conversion ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Expense & Conversion Name / Title is required and cannot be empty.",
      "Expense & Conversion ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Expense & Conversion data automatically in browser localStorage",
      "Export Expense & Conversion records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m4-proj-low",
    "moduleId": "m4",
    "moduleNumber": 4,
    "moduleTitle": "Module 4: Event Handling",
    "level": "Low",
    "title": "Keyboard Shortcut & Click Counter Panel",
    "description": "Build an interactive panel responding to onClick, onDoubleClick, onMouseEnter, and onKeyDown (Enter / Escape).",
    "steps": [
      "Attach camelCase handlers without invoking them during render",
      "Inspect e.type and e.key live on screen",
      "Extract multi-line logic into named handler functions",
      "Handle Escape key to reset panel"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Synthetic Events)"
    ],
    "objective": "Develop a Keyboard Shortcut & Click Counter Panel (Low Level) using Module 4: Event Handling concepts to build an interactive panel responding to onClick, onDoubleClick, onMouseEnter, and onKeyDown (Enter / Escape).",
    "problemStatement": "KeyFlow Interactions needs a modern, user-friendly React web application to streamline keyboard shortcut & click counter panel workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages event log data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Event Log Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Event ID (Auto Generate)",
      "Event Type (Click/DoubleClick/Hover/KeyDown)",
      "Key Pressed",
      "Target Element",
      "Timestamp",
      "Counter Value",
      "Propagation Mode"
    ],
    "categories": [
      "Mouse Click",
      "Double Click",
      "Mouse Hover",
      "Keyboard Shortcut",
      "Form Action"
    ],
    "statuses": [
      "Triggered",
      "Handled",
      "Prevented",
      "Cleared"
    ],
    "functionalRequirements": [
      {
        "heading": "Event Log Management",
        "items": [
          "Add new Event Log entry cleanly via React state",
          "Update and edit existing Event Log details",
          "Delete or remove Event Log with confirmation",
          "Search Event Log by ID or Title",
          "Display all Event Log records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Attach camelCase handlers without invoking them during render",
          "Inspect e.type and e.key live on screen",
          "Extract multi-line logic into named handler functions",
          "Handle Escape key to reset panel"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Event Log Count",
          "Active / Available Event Log Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Event Log ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Event Log Name / Title is required and cannot be empty.",
      "Event Log ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Event Log data automatically in browser localStorage",
      "Export Event Log records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m4-proj-medium",
    "moduleId": "m4",
    "moduleNumber": 4,
    "moduleTitle": "Module 4: Event Handling",
    "level": "Medium",
    "title": "Clickable Feed Cards with Nested Actions",
    "description": "Create a social/blog card feed where clicking a card opens it, while nested Like, Bookmark, and Delete buttons stop bubbling.",
    "steps": [
      "Attach onClick on parent card container",
      "Call e.stopPropagation() on all nested action buttons",
      "Pass post.id cleanly using () => handleAction(post.id)",
      "Display a live Event Propagation Log for testing"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Synthetic Events)"
    ],
    "objective": "Develop a Clickable Feed Cards with Nested Actions (Medium Level) using Module 4: Event Handling concepts to create a social/blog card feed where clicking a card opens it, while nested Like, Bookmark, and Delete buttons stop bubbling.",
    "problemStatement": "PulseFeed Media needs a modern, user-friendly React web application to streamline clickable feed cards with nested actions workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages feed post data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Feed Post Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Post ID (Auto Generate)",
      "Post Title",
      "Author Name",
      "Category",
      "Short Excerpt",
      "Like Count",
      "Bookmarked Flag",
      "Published Date",
      "Post Status"
    ],
    "categories": [
      "React Tips",
      "JavaScript",
      "UI Design",
      "Career Advice",
      "Project Showcase"
    ],
    "statuses": [
      "Published",
      "Bookmarked",
      "Draft",
      "Deleted"
    ],
    "functionalRequirements": [
      {
        "heading": "Feed Post Management",
        "items": [
          "Add new Feed Post entry cleanly via React state",
          "Update and edit existing Feed Post details",
          "Delete or remove Feed Post with confirmation",
          "Search Feed Post by ID or Title",
          "Display all Feed Post records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Attach onClick on parent card container",
          "Call e.stopPropagation() on all nested action buttons",
          "Pass post.id cleanly using () => handleAction(post.id)",
          "Display a live Event Propagation Log for testing"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Feed Post Count",
          "Active / Available Feed Post Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Feed Post ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Feed Post Name / Title is required and cannot be empty.",
      "Feed Post ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Feed Post data automatically in browser localStorage",
      "Export Feed Post records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m4-proj-high",
    "moduleId": "m4",
    "moduleNumber": 4,
    "moduleTitle": "Module 4: Event Handling",
    "level": "High",
    "title": "Custom Accessible Command Palette & Drag-Free Reorder",
    "description": "Build a keyboard-navigable menu (ArrowUp, ArrowDown, Enter, Escape) using SyntheticEvents and capture-phase click detection.",
    "steps": [
      "Handle keyboard navigation with onKeyDown + e.preventDefault()",
      "Use onClickCapture to track analytics before child handlers",
      "Prevent form reload on quick-create input with e.preventDefault()",
      "Support mouse hover + keyboard focus seamlessly"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Synthetic Events)"
    ],
    "objective": "Develop a Custom Accessible Command Palette & Drag-Free Reorder (High Level) using Module 4: Event Handling concepts to build a keyboard-navigable menu (ArrowUp, ArrowDown, Enter, Escape) using SyntheticEvents and capture-phase click detection.",
    "problemStatement": "SwiftCommand Workspace needs a modern, user-friendly React web application to streamline custom accessible command palette & drag-free reorder workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages command action data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Command Action Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Command ID (Auto Generate)",
      "Action Name",
      "Shortcut Key",
      "Category",
      "Description",
      "Priority Order",
      "Active Selection Flag",
      "Execution Status"
    ],
    "categories": [
      "Navigation",
      "Theme & Layout",
      "File Actions",
      "Developer Tools",
      "Quick Search"
    ],
    "statuses": [
      "Enabled",
      "Highlighted",
      "Executed",
      "Disabled"
    ],
    "functionalRequirements": [
      {
        "heading": "Command Action Management",
        "items": [
          "Add new Command Action entry cleanly via React state",
          "Update and edit existing Command Action details",
          "Delete or remove Command Action with confirmation",
          "Search Command Action by ID or Title",
          "Display all Command Action records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Handle keyboard navigation with onKeyDown + e.preventDefault()",
          "Use onClickCapture to track analytics before child handlers",
          "Prevent form reload on quick-create input with e.preventDefault()",
          "Support mouse hover + keyboard focus seamlessly"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Command Action Count",
          "Active / Available Command Action Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Command Action ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Command Action Name / Title is required and cannot be empty.",
      "Command Action ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Command Action data automatically in browser localStorage",
      "Export Command Action records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m5-proj-low",
    "moduleId": "m5",
    "moduleNumber": 5,
    "moduleTitle": "Module 5: Conditional Rendering",
    "level": "Low",
    "title": "Show/Hide FAQ Accordion & Password Peek",
    "description": "Build an FAQ list with Show/Hide toggles and a Password input with Show/Hide eye toggle.",
    "steps": [
      "Toggle boolean state cleanly with prev => !prev",
      "Render answer panel conditionally via &&",
      "Return null when an alert banner is dismissed",
      "Fix any potential count = 0 rendering traps"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Conditional Rendering)"
    ],
    "objective": "Develop a Show/Hide FAQ Accordion & Password Peek (Low Level) using Module 5: Conditional Rendering concepts to build an FAQ list with Show/Hide toggles and a Password input with Show/Hide eye toggle.",
    "problemStatement": "HelpDesk Pro needs a modern, user-friendly React web application to streamline show/hide faq accordion & password peek workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages faq & auth item data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "FAQ & Auth Item Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Item ID (Auto Generate)",
      "Question Title",
      "Detailed Answer",
      "Category",
      "Visibility Toggle (Open/Closed)",
      "Password Field Value",
      "Password Mask State"
    ],
    "categories": [
      "Account Setup",
      "Billing",
      "Security",
      "Troubleshooting",
      "General"
    ],
    "statuses": [
      "Expanded",
      "Collapsed",
      "Pinned",
      "Archived"
    ],
    "functionalRequirements": [
      {
        "heading": "FAQ & Auth Item Management",
        "items": [
          "Add new FAQ & Auth Item entry cleanly via React state",
          "Update and edit existing FAQ & Auth Item details",
          "Delete or remove FAQ & Auth Item with confirmation",
          "Search FAQ & Auth Item by ID or Title",
          "Display all FAQ & Auth Item records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Toggle boolean state cleanly with prev => !prev",
          "Render answer panel conditionally via &&",
          "Return null when an alert banner is dismissed",
          "Fix any potential count = 0 rendering traps"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total FAQ & Auth Item Count",
          "Active / Available FAQ & Auth Item Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by FAQ & Auth Item ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary FAQ & Auth Item Name / Title is required and cannot be empty.",
      "FAQ & Auth Item ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all FAQ & Auth Item data automatically in browser localStorage",
      "Export FAQ & Auth Item records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m5-proj-medium",
    "moduleId": "m5",
    "moduleNumber": 5,
    "moduleTitle": "Module 5: Conditional Rendering",
    "level": "Medium",
    "title": "Multi-State Data Dashboard (Loading / Empty / Error / Success)",
    "description": "Build a status-driven dashboard showcasing Early Return for loading/error states, empty state CTA, and unread badge.",
    "steps": [
      "Switch between loading, error, empty, and success states",
      "Use Early Return pattern cleanly after all Hooks",
      "Render unread notifications safely with count > 0 && ...",
      "Provide a Retry button on the error screen"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Conditional Rendering)"
    ],
    "objective": "Develop a Multi-State Data Dashboard (Loading / Empty / Error / Success) (Medium Level) using Module 5: Conditional Rendering concepts to build a status-driven dashboard showcasing Early Return for loading/error states, empty state CTA, and unread badge.",
    "problemStatement": "CloudPulse Ops needs a modern, user-friendly React web application to streamline multi-state data dashboard (loading / empty / error / success) workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages dashboard feed data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Dashboard Feed Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Feed ID (Auto Generate)",
      "Metric Title",
      "Current Value",
      "Category",
      "Notification Count",
      "View State (Loading/Empty/Error/Success)",
      "Last Updated"
    ],
    "categories": [
      "Sales Metrics",
      "System Health",
      "User Signups",
      "Support Tickets",
      "Alerts"
    ],
    "statuses": [
      "Loading",
      "Success",
      "Empty",
      "Error"
    ],
    "functionalRequirements": [
      {
        "heading": "Dashboard Feed Management",
        "items": [
          "Add new Dashboard Feed entry cleanly via React state",
          "Update and edit existing Dashboard Feed details",
          "Delete or remove Dashboard Feed with confirmation",
          "Search Dashboard Feed by ID or Title",
          "Display all Dashboard Feed records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Switch between loading, error, empty, and success states",
          "Use Early Return pattern cleanly after all Hooks",
          "Render unread notifications safely with count > 0 && ...",
          "Provide a Retry button on the error screen"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Dashboard Feed Count",
          "Active / Available Dashboard Feed Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Dashboard Feed ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Dashboard Feed Name / Title is required and cannot be empty.",
      "Dashboard Feed ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Dashboard Feed data automatically in browser localStorage",
      "Export Dashboard Feed records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m5-proj-high",
    "moduleId": "m5",
    "moduleNumber": 5,
    "moduleTitle": "Module 5: Conditional Rendering",
    "level": "High",
    "title": "Role-Based Access Control (RBAC) SaaS Shell",
    "description": "Build a multi-role dashboard (Guest, Student, Mentor, Admin) rendering dynamic navigation, gated widgets, and feature flags.",
    "steps": [
      "Use clean lookup maps instead of deeply nested ternaries",
      "Conditionally gate Admin panels while keeping hooks order valid",
      "Preserve tab state vs unmount state intentionally",
      "Add live Role Switcher bar to test all 4 roles"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Conditional Rendering)"
    ],
    "objective": "Develop a Role-Based Access Control (RBAC) SaaS Shell (High Level) using Module 5: Conditional Rendering concepts to build a multi-role dashboard (Guest, Student, Mentor, Admin) rendering dynamic navigation, gated widgets, and feature flags.",
    "problemStatement": "NexusCore SaaS needs a modern, user-friendly React web application to streamline role-based access control (rbac) saas shell workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages role & permission data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Role & Permission Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "User ID (Auto Generate)",
      "User Name",
      "Email Address",
      "Assigned Role",
      "Department",
      "Feature Flags (Array)",
      "Dashboard Access Level",
      "Account Status"
    ],
    "categories": [
      "Guest",
      "Student",
      "Mentor",
      "Admin",
      "Super Admin"
    ],
    "statuses": [
      "Active",
      "Restricted",
      "Pending Invite",
      "Suspended"
    ],
    "functionalRequirements": [
      {
        "heading": "Role & Permission Management",
        "items": [
          "Add new Role & Permission entry cleanly via React state",
          "Update and edit existing Role & Permission details",
          "Delete or remove Role & Permission with confirmation",
          "Search Role & Permission by ID or Title",
          "Display all Role & Permission records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Use clean lookup maps instead of deeply nested ternaries",
          "Conditionally gate Admin panels while keeping hooks order valid",
          "Preserve tab state vs unmount state intentionally",
          "Add live Role Switcher bar to test all 4 roles"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Role & Permission Count",
          "Active / Available Role & Permission Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Role & Permission ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Role & Permission Name / Title is required and cannot be empty.",
      "Role & Permission ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Role & Permission data automatically in browser localStorage",
      "Export Role & Permission records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m6-proj-low",
    "moduleId": "m6",
    "moduleNumber": 6,
    "moduleTitle": "Module 6: Lists & Keys",
    "level": "Low",
    "title": "Dynamic Todo List with Stable IDs",
    "description": "Build a Todo app that adds items with crypto.randomUUID() and deletes rows cleanly with zero key warnings.",
    "steps": [
      "Render list using map() with explicit return or ()",
      "Use key={todo.id}, never array index",
      "Generate IDs via crypto.randomUUID() on creation",
      "Verify zero React console warnings"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Lists, Keys & Array Methods)"
    ],
    "objective": "Develop a Dynamic Todo List with Stable IDs (Low Level) using Module 6: Lists & Keys concepts to build a Todo app that adds items with crypto.randomUUID() and deletes rows cleanly with zero key warnings.",
    "problemStatement": "TaskSpark Daily needs a modern, user-friendly React web application to streamline dynamic todo list with stable ids workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages todo task data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Todo Task Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Task ID (crypto.randomUUID)",
      "Task Title",
      "Category",
      "Priority Level",
      "Due Date",
      "Completed Flag",
      "Task Status"
    ],
    "categories": [
      "Study",
      "Coding Practice",
      "Work",
      "Personal",
      "Revision"
    ],
    "statuses": [
      "Pending",
      "In Progress",
      "Completed",
      "Archived"
    ],
    "functionalRequirements": [
      {
        "heading": "Todo Task Management",
        "items": [
          "Add new Todo Task entry cleanly via React state",
          "Update and edit existing Todo Task details",
          "Delete or remove Todo Task with confirmation",
          "Search Todo Task by ID or Title",
          "Display all Todo Task records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Render list using map() with explicit return or ()",
          "Use key={todo.id}, never array index",
          "Generate IDs via crypto.randomUUID() on creation",
          "Verify zero React console warnings"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Todo Task Count",
          "Active / Available Todo Task Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Todo Task ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Todo Task Name / Title is required and cannot be empty.",
      "Todo Task ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Todo Task data automatically in browser localStorage",
      "Export Todo Task records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m6-proj-medium",
    "moduleId": "m6",
    "moduleNumber": 6,
    "moduleTitle": "Module 6: Lists & Keys",
    "level": "Medium",
    "title": "Searchable & Sortable Course Catalog",
    "description": "Build a catalog supporting live search filtering, safe non-mutating A-Z / Price sorting, and category tags.",
    "steps": [
      "Copy state before sorting: [...items].sort(...) or toSorted()",
      "Use numeric comparator (a, b) => a - b and localeCompare()",
      "Keep key={course.id} stable across filter and sort changes",
      "Show a clean 'No courses match your search' state"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Lists, Keys & Array Methods)"
    ],
    "objective": "Develop a Searchable & Sortable Course Catalog (Medium Level) using Module 6: Lists & Keys concepts to build a catalog supporting live search filtering, safe non-mutating A-Z / Price sorting, and category tags.",
    "problemStatement": "SkillBridge Academy needs a modern, user-friendly React web application to streamline searchable & sortable course catalog workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages course listing data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Course Listing Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Course ID (Auto Generate)",
      "Course Title",
      "Instructor Name",
      "Category",
      "Price (INR)",
      "Duration (Hours)",
      "Skill Level",
      "Rating",
      "Course Status"
    ],
    "categories": [
      "React.js",
      "JavaScript",
      "CSS & Tailwind",
      "Node.js",
      "System Design",
      "Interview Prep"
    ],
    "statuses": [
      "Open Enrollment",
      "Bestseller",
      "New Release",
      "Archived"
    ],
    "functionalRequirements": [
      {
        "heading": "Course Listing Management",
        "items": [
          "Add new Course Listing entry cleanly via React state",
          "Update and edit existing Course Listing details",
          "Delete or remove Course Listing with confirmation",
          "Search Course Listing by ID or Title",
          "Display all Course Listing records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Copy state before sorting: [...items].sort(...) or toSorted()",
          "Use numeric comparator (a, b) => a - b and localeCompare()",
          "Keep key={course.id} stable across filter and sort changes",
          "Show a clean 'No courses match your search' state"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Course Listing Count",
          "Active / Available Course Listing Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Course Listing ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Course Listing Name / Title is required and cannot be empty.",
      "Course Listing ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Course Listing data automatically in browser localStorage",
      "Export Course Listing records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m6-proj-high",
    "moduleId": "m6",
    "moduleNumber": 6,
    "moduleTitle": "Module 6: Lists & Keys",
    "level": "High",
    "title": "Key-Reset Multi-User Chat & Bug Comparison Lab",
    "description": "Build a chat switcher using `key={activeUserId}` to reset draft state cleanly, plus a live Index-Key vs ID-Key bug demonstrator.",
    "steps": [
      "Demonstrate why deleting row 1 with index keys corrupts input state",
      "Fix it side-by-side using stable IDs",
      "Use `<ChatBox key={selectedUser.id} />` to reset input drafts automatically",
      "Use `<Fragment key={group.id}>` for grouped list headers"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Lists, Keys & Array Methods)"
    ],
    "objective": "Develop a Key-Reset Multi-User Chat & Bug Comparison Lab (High Level) using Module 6: Lists & Keys concepts to build a chat switcher using `key={activeUserId}` to reset draft state cleanly, plus a live Index-Key vs ID-Key bug demonstrator.",
    "problemStatement": "ChatterBox Labs needs a modern, user-friendly React web application to streamline key-reset multi-user chat & bug comparison lab workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages chat thread data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Chat Thread Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "User ID (Stable Key)",
      "Contact Name",
      "Role / Tag",
      "Draft Message Text",
      "Message History (Array)",
      "Unread Count",
      "Key Mode (ID vs Index)",
      "Thread Status"
    ],
    "categories": [
      "Team Channel",
      "Direct Message",
      "Support Chat",
      "Mentor Thread",
      "Bug Lab"
    ],
    "statuses": [
      "Online",
      "Away",
      "Unread",
      "Muted"
    ],
    "functionalRequirements": [
      {
        "heading": "Chat Thread Management",
        "items": [
          "Add new Chat Thread entry cleanly via React state",
          "Update and edit existing Chat Thread details",
          "Delete or remove Chat Thread with confirmation",
          "Search Chat Thread by ID or Title",
          "Display all Chat Thread records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Demonstrate why deleting row 1 with index keys corrupts input state",
          "Fix it side-by-side using stable IDs",
          "Use `<ChatBox key={selectedUser.id} />` to reset input drafts automatically",
          "Use `<Fragment key={group.id}>` for grouped list headers"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Chat Thread Count",
          "Active / Available Chat Thread Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Chat Thread ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Chat Thread Name / Title is required and cannot be empty.",
      "Chat Thread ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Chat Thread data automatically in browser localStorage",
      "Export Chat Thread records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m7-proj-low",
    "moduleId": "m7",
    "moduleNumber": 7,
    "moduleTitle": "Module 7: Forms & Zod Validation",
    "level": "Low",
    "title": "Contact Form with Single Change Handler",
    "description": "Build a controlled Contact Form (name, email, topic select, message textarea, newsletter checkbox) powered by one handleChange.",
    "steps": [
      "Initialize all controlled strings to '' (never undefined)",
      "Use one [name] handler supporting text, select, and checkbox",
      "Call e.preventDefault() on submit and validate required fields",
      "Show clear inline error messages"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Controlled Forms & Validation)"
    ],
    "objective": "Develop a Contact Form with Single Change Handler (Low Level) using Module 7: Forms & Zod Validation concepts to build a controlled Contact Form (name, email, topic select, message textarea, newsletter checkbox) powered by one handleChange.",
    "problemStatement": "ConnectWave Support needs a modern, user-friendly React web application to streamline contact form with single change handler workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages contact inquiry data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Contact Inquiry Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Inquiry ID (Auto Generate)",
      "Full Name",
      "Email Address",
      "Topic Select",
      "Message Body",
      "Newsletter Opt-In (Checkbox)",
      "Submitted At",
      "Inquiry Status"
    ],
    "categories": [
      "General Query",
      "Course Support",
      "Bug Report",
      "Partnership",
      "Feedback"
    ],
    "statuses": [
      "New",
      "Reviewed",
      "Replied",
      "Closed"
    ],
    "functionalRequirements": [
      {
        "heading": "Contact Inquiry Management",
        "items": [
          "Add new Contact Inquiry entry cleanly via React state",
          "Update and edit existing Contact Inquiry details",
          "Delete or remove Contact Inquiry with confirmation",
          "Search Contact Inquiry by ID or Title",
          "Display all Contact Inquiry records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Initialize all controlled strings to '' (never undefined)",
          "Use one [name] handler supporting text, select, and checkbox",
          "Call e.preventDefault() on submit and validate required fields",
          "Show clear inline error messages"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Contact Inquiry Count",
          "Active / Available Contact Inquiry Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Contact Inquiry ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Contact Inquiry Name / Title is required and cannot be empty.",
      "Contact Inquiry ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Contact Inquiry data automatically in browser localStorage",
      "Export Contact Inquiry records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m7-proj-medium",
    "moduleId": "m7",
    "moduleNumber": 7,
    "moduleTitle": "Module 7: Forms & Zod Validation",
    "level": "Medium",
    "title": "Job Application Form with File Upload & Preview",
    "description": "Build a multi-field application form with radio experience level, multi-checkbox skills, and resume/avatar file validation.",
    "steps": [
      "Validate uploaded file size (< 2MB) and MIME type",
      "Preview uploaded profile image via URL.createObjectURL()",
      "Toggle multi-checkbox skills array immutably",
      "Show live summary preview before final submit"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Controlled Forms & Validation)"
    ],
    "objective": "Develop a Job Application Form with File Upload & Preview (Medium Level) using Module 7: Forms & Zod Validation concepts to build a multi-field application form with radio experience level, multi-checkbox skills, and resume/avatar file validation.",
    "problemStatement": "HireCraft Talent needs a modern, user-friendly React web application to streamline job application form with file upload & preview workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages job application data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Job Application Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Application ID (Auto Generate)",
      "Candidate Name",
      "Email Address",
      "Phone Number",
      "Experience Level (Radio)",
      "Skills Selected (Checkboxes)",
      "Portfolio URL",
      "Resume / Avatar File",
      "Application Status"
    ],
    "categories": [
      "Frontend Intern",
      "Junior React Dev",
      "UI Developer",
      "Full-Stack Trainee"
    ],
    "statuses": [
      "Submitted",
      "Shortlisted",
      "Interview Scheduled",
      "Rejected"
    ],
    "functionalRequirements": [
      {
        "heading": "Job Application Management",
        "items": [
          "Add new Job Application entry cleanly via React state",
          "Update and edit existing Job Application details",
          "Delete or remove Job Application with confirmation",
          "Search Job Application by ID or Title",
          "Display all Job Application records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Validate uploaded file size (< 2MB) and MIME type",
          "Preview uploaded profile image via URL.createObjectURL()",
          "Toggle multi-checkbox skills array immutably",
          "Show live summary preview before final submit"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Job Application Count",
          "Active / Available Job Application Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Job Application ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Job Application Name / Title is required and cannot be empty.",
      "Job Application ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Job Application data automatically in browser localStorage",
      "Export Job Application records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m7-proj-high",
    "moduleId": "m7",
    "moduleNumber": 7,
    "moduleTitle": "Module 7: Forms & Zod Validation",
    "level": "High",
    "title": "Sign Up Form Built 3 Ways (useState vs RHF vs RHF + Zod)",
    "description": "Build a tabbed showcase comparing the exact same Sign Up form in plain useState, React Hook Form, and React Hook Form + Zod.",
    "steps": [
      "Tab 1: Controlled useState + manual validate() function",
      "Tab 2: React Hook Form with register() and handleSubmit()",
      "Tab 3: Zod schema with z.coerce.number() and .refine() password match",
      "Display render count comparison across all 3 versions"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (Controlled Forms & Validation)"
    ],
    "objective": "Develop a Sign Up Form Built 3 Ways (useState vs RHF vs RHF + Zod) (High Level) using Module 7: Forms & Zod Validation concepts to build a tabbed showcase comparing the exact same Sign Up form in plain useState, React Hook Form, and React Hook Form + Zod.",
    "problemStatement": "AuthGuard Studio needs a modern, user-friendly React web application to streamline sign up form built 3 ways (usestate vs rhf vs rhf + zod) workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages sign up form data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Sign Up Form Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Account ID (Auto Generate)",
      "Full Name",
      "Email Address",
      "Password",
      "Confirm Password",
      "Role Selection",
      "Terms Accepted (Checkbox)",
      "Form Engine Mode (useState / RHF / RHF+Zod)"
    ],
    "categories": [
      "useState Form",
      "React Hook Form",
      "RHF + Zod Schema",
      "Enterprise Validation"
    ],
    "statuses": [
      "Idle",
      "Validating",
      "Submitted",
      "Validation Error"
    ],
    "functionalRequirements": [
      {
        "heading": "Sign Up Form Management",
        "items": [
          "Add new Sign Up Form entry cleanly via React state",
          "Update and edit existing Sign Up Form details",
          "Delete or remove Sign Up Form with confirmation",
          "Search Sign Up Form by ID or Title",
          "Display all Sign Up Form records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Tab 1: Controlled useState + manual validate() function",
          "Tab 2: React Hook Form with register() and handleSubmit()",
          "Tab 3: Zod schema with z.coerce.number() and .refine() password match",
          "Display render count comparison across all 3 versions"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Sign Up Form Count",
          "Active / Available Sign Up Form Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Sign Up Form ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Sign Up Form Name / Title is required and cannot be empty.",
      "Sign Up Form ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Sign Up Form data automatically in browser localStorage",
      "Export Sign Up Form records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m8-proj-low",
    "moduleId": "m8",
    "moduleNumber": 8,
    "moduleTitle": "Module 8: useEffect & Lifecycle",
    "level": "Low",
    "title": "Live Window Size & Document Title Sync",
    "description": "Track real-time browser window width/height with resize cleanup and sync unread count to document.title.",
    "steps": [
      "Attach window resize listener inside useEffect(..., [])",
      "Return cleanup () => window.removeEventListener(...)",
      "Update document.title dynamically on count changes",
      "Verify zero duplicate listeners in Strict Mode"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useEffect & Cleanup)"
    ],
    "objective": "Develop a Live Window Size & Document Title Sync (Low Level) using Module 8: useEffect & Lifecycle concepts to track real-time browser window width/height with resize cleanup and sync unread count to document.title.",
    "problemStatement": "ViewPort Utilities needs a modern, user-friendly React web application to streamline live window size & document title sync workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages viewport & title monitor data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Viewport & Title Monitor Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Monitor ID (Auto Generate)",
      "Window Width (px)",
      "Window Height (px)",
      "Breakpoint Label",
      "Unread Notification Count",
      "Document Title Preview",
      "Listener Status"
    ],
    "categories": [
      "Mobile (<640px)",
      "Tablet (640-1024px)",
      "Desktop (>1024px)",
      "Ultrawide"
    ],
    "statuses": [
      "Active Listener",
      "Cleaned Up",
      "Unread Alert",
      "Synced"
    ],
    "functionalRequirements": [
      {
        "heading": "Viewport & Title Monitor Management",
        "items": [
          "Add new Viewport & Title Monitor entry cleanly via React state",
          "Update and edit existing Viewport & Title Monitor details",
          "Delete or remove Viewport & Title Monitor with confirmation",
          "Search Viewport & Title Monitor by ID or Title",
          "Display all Viewport & Title Monitor records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Attach window resize listener inside useEffect(..., [])",
          "Return cleanup () => window.removeEventListener(...)",
          "Update document.title dynamically on count changes",
          "Verify zero duplicate listeners in Strict Mode"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Viewport & Title Monitor Count",
          "Active / Available Viewport & Title Monitor Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Viewport & Title Monitor ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Viewport & Title Monitor Name / Title is required and cannot be empty.",
      "Viewport & Title Monitor ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Viewport & Title Monitor data automatically in browser localStorage",
      "Export Viewport & Title Monitor records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m8-proj-medium",
    "moduleId": "m8",
    "moduleNumber": 8,
    "moduleTitle": "Module 8: useEffect & Lifecycle",
    "level": "Medium",
    "title": "Stopwatch & Countdown Timer Suite",
    "description": "Build a Start / Pause / Lap / Reset Stopwatch using useEffect intervals with bulletproof cleanup.",
    "steps": [
      "Start setInterval inside useEffect depending on [isRunning]",
      "Use functional setSeconds(s => s + 1) to avoid stale closures",
      "Return () => clearInterval(id) cleanly",
      "Record lap timestamps immutably"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useEffect & Cleanup)"
    ],
    "objective": "Develop a Stopwatch & Countdown Timer Suite (Medium Level) using Module 8: useEffect & Lifecycle concepts to build a Start / Pause / Lap / Reset Stopwatch using useEffect intervals with bulletproof cleanup.",
    "problemStatement": "ChronoTrack Fitness needs a modern, user-friendly React web application to streamline stopwatch & countdown timer suite workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages timer session data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Timer Session Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Session ID (Auto Generate)",
      "Timer Mode (Stopwatch/Countdown)",
      "Elapsed / Remaining Time",
      "Lap Records (Array)",
      "Target Duration (Seconds)",
      "Interval Status"
    ],
    "categories": [
      "Study Pomodoro",
      "Workout Sprint",
      "Exam Timer",
      "Coding Drill"
    ],
    "statuses": [
      "Idle",
      "Running",
      "Paused",
      "Completed"
    ],
    "functionalRequirements": [
      {
        "heading": "Timer Session Management",
        "items": [
          "Add new Timer Session entry cleanly via React state",
          "Update and edit existing Timer Session details",
          "Delete or remove Timer Session with confirmation",
          "Search Timer Session by ID or Title",
          "Display all Timer Session records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Start setInterval inside useEffect depending on [isRunning]",
          "Use functional setSeconds(s => s + 1) to avoid stale closures",
          "Return () => clearInterval(id) cleanly",
          "Record lap timestamps immutably"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Timer Session Count",
          "Active / Available Timer Session Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Timer Session ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Timer Session Name / Title is required and cannot be empty.",
      "Timer Session ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Timer Session data automatically in browser localStorage",
      "Export Timer Session records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m8-proj-high",
    "moduleId": "m8",
    "moduleNumber": 8,
    "moduleTitle": "Module 8: useEffect & Lifecycle",
    "level": "High",
    "title": "Race-Condition-Proof Live GitHub/User Explorer",
    "description": "Fetch user details by ID with AbortController + ignore flag so rapid clicks never display stale data.",
    "steps": [
      "Fetch user data when selectedUserId changes",
      "Implement AbortController + let ignore = false cleanup",
      "Test rapid switching between User 1 -> 5 without race bugs",
      "Ensure derived stats are calculated without extra useEffect"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useEffect & Cleanup)"
    ],
    "objective": "Develop a Race-Condition-Proof Live GitHub/User Explorer (High Level) using Module 8: useEffect & Lifecycle concepts to fetch user details by ID with AbortController + ignore flag so rapid clicks never display stale data.",
    "problemStatement": "DevLookup Hub needs a modern, user-friendly React web application to streamline race-condition-proof live github/user explorer workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages github / user profile data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "GitHub / User Profile Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Request ID (Auto Generate)",
      "Username / User ID",
      "Display Name",
      "Public Repos Count",
      "Followers Count",
      "Bio & Location",
      "AbortController Signal State",
      "Fetch Status"
    ],
    "categories": [
      "Frontend Devs",
      "Open Source Maintainers",
      "Students",
      "Organizations"
    ],
    "statuses": [
      "Fetching",
      "Loaded",
      "Aborted (Stale)",
      "Not Found / Error"
    ],
    "functionalRequirements": [
      {
        "heading": "GitHub / User Profile Management",
        "items": [
          "Add new GitHub / User Profile entry cleanly via React state",
          "Update and edit existing GitHub / User Profile details",
          "Delete or remove GitHub / User Profile with confirmation",
          "Search GitHub / User Profile by ID or Title",
          "Display all GitHub / User Profile records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Fetch user data when selectedUserId changes",
          "Implement AbortController + let ignore = false cleanup",
          "Test rapid switching between User 1 -> 5 without race bugs",
          "Ensure derived stats are calculated without extra useEffect"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total GitHub / User Profile Count",
          "Active / Available GitHub / User Profile Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by GitHub / User Profile ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary GitHub / User Profile Name / Title is required and cannot be empty.",
      "GitHub / User Profile ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all GitHub / User Profile data automatically in browser localStorage",
      "Export GitHub / User Profile records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m9-proj-low",
    "moduleId": "m9",
    "moduleNumber": 9,
    "moduleTitle": "Module 9: useRef & DOM Access",
    "level": "Low",
    "title": "Auto-Focus Login & Previous Value Tracker",
    "description": "Focus the email input on mount and display both current and previous input values using a custom usePrevious ref hook.",
    "steps": [
      "Attach emailRef to input and call emailRef.current?.focus()",
      "Implement usePrevious(value) using useRef + useEffect",
      "Verify mutating ref.current causes zero extra re-renders",
      "Add Clear & Refocus button"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useRef & React 19 Ref API)"
    ],
    "objective": "Develop a Auto-Focus Login & Previous Value Tracker (Low Level) using Module 9: useRef & DOM Access concepts to focus the email input on mount and display both current and previous input values using a custom usePrevious ref hook.",
    "problemStatement": "FocusFlow Auth needs a modern, user-friendly React web application to streamline auto-focus login & previous value tracker workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages login & ref tracker data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Login & Ref Tracker Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Session ID (Auto Generate)",
      "Email Input (Auto-Focused)",
      "Password Input",
      "Current Input Value",
      "Previous Input Value (usePrevious)",
      "Render Count Ref",
      "Focus Status"
    ],
    "categories": [
      "Standard Login",
      "Quick PIN",
      "OTP Verification",
      "Password Reset"
    ],
    "statuses": [
      "Focused",
      "Blurred",
      "Validated",
      "Signed In"
    ],
    "functionalRequirements": [
      {
        "heading": "Login & Ref Tracker Management",
        "items": [
          "Add new Login & Ref Tracker entry cleanly via React state",
          "Update and edit existing Login & Ref Tracker details",
          "Delete or remove Login & Ref Tracker with confirmation",
          "Search Login & Ref Tracker by ID or Title",
          "Display all Login & Ref Tracker records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Attach emailRef to input and call emailRef.current?.focus()",
          "Implement usePrevious(value) using useRef + useEffect",
          "Verify mutating ref.current causes zero extra re-renders",
          "Add Clear & Refocus button"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Login & Ref Tracker Count",
          "Active / Available Login & Ref Tracker Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Login & Ref Tracker ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Login & Ref Tracker Name / Title is required and cannot be empty.",
      "Login & Ref Tracker ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Login & Ref Tracker data automatically in browser localStorage",
      "Export Login & Ref Tracker records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m9-proj-medium",
    "moduleId": "m9",
    "moduleNumber": 9,
    "moduleTitle": "Module 9: useRef & DOM Access",
    "level": "Medium",
    "title": "Smooth Scroll Documentation Navigator & Video Controller",
    "description": "Build a multi-section page with smooth scrollIntoView() buttons and custom Play/Pause/Seek controls for an HTML5 video.",
    "steps": [
      "Store section refs and call scrollIntoView({ behavior: 'smooth' })",
      "Control <video ref={videoRef}> imperatively",
      "Store a Stopwatch timerId inside useRef without re-renders",
      "Display live render counter safely"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useRef & React 19 Ref API)"
    ],
    "objective": "Develop a Smooth Scroll Documentation Navigator & Video Controller (Medium Level) using Module 9: useRef & DOM Access concepts to build a multi-section page with smooth scrollIntoView() buttons and custom Play/Pause/Seek controls for an HTML5 video.",
    "problemStatement": "DocStream Player needs a modern, user-friendly React web application to streamline smooth scroll documentation navigator & video controller workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages media & section navigator data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Media & Section Navigator Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Bookmark ID (Auto Generate)",
      "Section Title",
      "Scroll Target Ref",
      "Video Source URL",
      "Current Playback Time",
      "Playback Rate (1x/1.5x/2x)",
      "Player Status"
    ],
    "categories": [
      "Overview Section",
      "Tutorial Video",
      "API Reference",
      "Live Demo",
      "FAQ"
    ],
    "statuses": [
      "Playing",
      "Paused",
      "Seeking",
      "Completed"
    ],
    "functionalRequirements": [
      {
        "heading": "Media & Section Navigator Management",
        "items": [
          "Add new Media & Section Navigator entry cleanly via React state",
          "Update and edit existing Media & Section Navigator details",
          "Delete or remove Media & Section Navigator with confirmation",
          "Search Media & Section Navigator by ID or Title",
          "Display all Media & Section Navigator records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Store section refs and call scrollIntoView({ behavior: 'smooth' })",
          "Control <video ref={videoRef}> imperatively",
          "Store a Stopwatch timerId inside useRef without re-renders",
          "Display live render counter safely"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Media & Section Navigator Count",
          "Active / Available Media & Section Navigator Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Media & Section Navigator ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Media & Section Navigator Name / Title is required and cannot be empty.",
      "Media & Section Navigator ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Media & Section Navigator data automatically in browser localStorage",
      "Export Media & Section Navigator records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  },
  {
    "id": "m9-proj-high",
    "moduleId": "m9",
    "moduleNumber": 9,
    "moduleTitle": "Module 9: useRef & DOM Access",
    "level": "High",
    "title": "Reusable Form Input Library (React 19 ref Prop + useImperativeHandle)",
    "description": "Build a reusable TextField component exposing only focus(), selectAll(), and shakeError() via useImperativeHandle and React 19 ref prop.",
    "steps": [
      "Accept `ref` directly as a prop (React 19 pattern)",
      "Expose restricted focus() and clear() API via useImperativeHandle",
      "Auto-focus the first invalid field when parent form submits",
      "Use a Map inside one useRef for dynamic multi-row focus"
    ],
    "deliverables": [
      "Clean Vite + React component folder structure",
      "Zero console warnings or unhandled errors",
      "Responsive desktop & mobile layout",
      "README with screenshots and live demo link"
    ],
    "technology": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js (useRef & React 19 Ref API)"
    ],
    "objective": "Develop a Reusable Form Input Library (React 19 ref Prop + useImperativeHandle) (High Level) using Module 9: useRef & DOM Access concepts to build a reusable TextField component exposing only focus(), selectAll(), and shakeError() via useImperativeHandle and React 19 ref prop.",
    "problemStatement": "FormKit Design System needs a modern, user-friendly React web application to streamline reusable form input library (react 19 ref prop + useimperativehandle) workflows. Currently, users struggle with manual tracking and inconsistent UI states. Your goal is to build a clean, maintainable React application that manages imperative textfield data, interactive user flows, and live status summaries seamlessly.",
    "registrationTitle": "Imperative TextField Specification & Form Fields",
    "registrationIntro": "Create a clean React component / form supporting the following fields:",
    "formFields": [
      "Field ID (Auto Generate)",
      "Field Label",
      "Input Value",
      "Validation Pattern",
      "Exposed Ref Methods (focus, selectAll, shakeError)",
      "Error Message",
      "Field Status"
    ],
    "categories": [
      "Text Input",
      "Email Field",
      "Password Field",
      "Search Box",
      "Numeric Input"
    ],
    "statuses": [
      "Pristine",
      "Focused",
      "Valid",
      "Error (Shaken)"
    ],
    "functionalRequirements": [
      {
        "heading": "Imperative TextField Management",
        "items": [
          "Add new Imperative TextField entry cleanly via React state",
          "Update and edit existing Imperative TextField details",
          "Delete or remove Imperative TextField with confirmation",
          "Search Imperative TextField by ID or Title",
          "Display all Imperative TextField records in a clean responsive layout"
        ]
      },
      {
        "heading": "Core Module Implementation",
        "items": [
          "Accept `ref` directly as a prop (React 19 pattern)",
          "Expose restricted focus() and clear() API via useImperativeHandle",
          "Auto-focus the first invalid field when parent form submits",
          "Use a Map inside one useRef for dynamic multi-row focus"
        ]
      },
      {
        "heading": "Reports & Live Summary",
        "items": [
          "Total Imperative TextField Count",
          "Active / Available Imperative TextField Count",
          "Category-wise breakdown summary",
          "Dynamic derived metrics updated in real time",
          "Zero console errors or React key warnings"
        ]
      },
      {
        "heading": "Search, Filter & Sort",
        "items": [
          "Live search by Imperative TextField ID or Name",
          "Filter records by Category",
          "Filter records by Status",
          "Sort records cleanly without mutating original state"
        ]
      }
    ],
    "validationRules": [
      "Primary Imperative TextField Name / Title is required and cannot be empty.",
      "Imperative TextField ID / Code must be unique across all records.",
      "Numeric fields (price, quantity, score, or duration) must be valid and non-negative.",
      "Required selections (Category and Status) must be chosen before submission.",
      "Duplicate entries or conflicting actions must be prevented with clear user feedback.",
      "Form inputs and interactive controls must display clear inline validation messages."
    ],
    "bonusFeatures": [
      "Persist all Imperative TextField data automatically in browser localStorage",
      "Export Imperative TextField records as downloadable JSON or CSV",
      "Print-friendly summary view / report layout",
      "Dark / Light Theme toggle matching user preference",
      "Keyboard shortcuts (Enter to submit, Escape to close modals)",
      "Responsive mobile-first layout with clean empty-state illustrations"
    ]
  }
];
