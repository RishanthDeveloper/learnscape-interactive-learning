// Locally defined learning paths. Lesson ids are generated as `${pathId}-s${stage}-l${lesson}`.

const build = (id, stages) =>
  stages.map(([level, title, description, topics, lessons], si) => ({
    id: `${id}-s${si + 1}`,
    level,
    title,
    description,
    topics,
    lessons: lessons.map((t, li) => ({ id: `${id}-s${si + 1}-l${li + 1}`, title: t })),
  }))

const raw = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Monitor',
    tagline: 'From semantic HTML to production React apps.',
    description: 'Learn to build fast, accessible and beautiful interfaces for the web.',
    courseIds: ['modern-react', 'ui-ux-fundamentals'],
    stages: [
      ['Beginner', 'Web Foundations', 'Structure and style your first pages.', ['HTML', 'CSS', 'Accessibility'], ['Semantic HTML', 'CSS box model and layout', 'Flexbox and grid', 'Accessible forms']],
      ['Intermediate', 'JavaScript and Interaction', 'Make pages dynamic.', ['ES6+', 'DOM', 'APIs'], ['Modern JavaScript', 'Working with the DOM', 'Fetching data', 'Asynchronous code']],
      ['Advanced', 'React and Production', 'Ship real applications.', ['React', 'Routing', 'Performance'], ['Components and hooks', 'State architecture', 'Routing and code splitting', 'Performance and testing']],
    ],
  },
  {
    id: 'java',
    title: 'Java Programming',
    icon: 'Coffee',
    tagline: 'Object-oriented foundations to backend-ready skills.',
    description: 'Gain the core skills needed for Java development and enterprise backends.',
    courseIds: ['java-essentials', 'dsa-masterclass'],
    stages: [
      ['Beginner', 'Java Basics', 'Syntax, types and control flow.', ['Syntax', 'Types', 'Loops'], ['Install and run Java', 'Types and operators', 'Control flow', 'Methods and arrays']],
      ['Intermediate', 'Object-Oriented Design', 'Model real problems with objects.', ['Classes', 'Inheritance', 'Interfaces'], ['Classes and encapsulation', 'Inheritance and polymorphism', 'Interfaces and generics']],
      ['Advanced', 'Collections, Streams and Concurrency', 'Write modern, robust Java.', ['Collections', 'Streams', 'Threads'], ['Collections framework', 'Streams and lambdas', 'Concurrency basics', 'Testing with JUnit']],
    ],
  },
  {
    id: 'python',
    title: 'Python Programming',
    icon: 'Terminal',
    tagline: 'Automate, analyse and build with Python.',
    description: 'A practical route from first script to confident, idiomatic Python.',
    courseIds: ['python-everyone', 'linear-algebra'],
    stages: [
      ['Beginner', 'Python Basics', 'Learn the language essentials.', ['Syntax', 'Data types', 'Control flow'], ['Variables and types', 'Conditions and loops', 'Functions']],
      ['Intermediate', 'Data and Files', 'Work with real data.', ['Collections', 'Files', 'Modules'], ['Lists, dicts and sets', 'File handling', 'Modules and packages', 'Error handling']],
      ['Advanced', 'Idiomatic Python', 'Write elegant, maintainable code.', ['OOP', 'Generators', 'Testing'], ['Classes and dataclasses', 'Iterators and generators', 'Decorators', 'Testing with pytest']],
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    icon: 'PenTool',
    tagline: 'Research, design and test user-centred products.',
    description: 'Master the design process, from understanding users to polished interfaces.',
    courseIds: ['ui-ux-fundamentals', 'design-systems'],
    stages: [
      ['Beginner', 'Design Thinking', 'Understand people and problems.', ['Research', 'Personas', 'Journeys'], ['What good design is', 'User interviews', 'Personas and journeys']],
      ['Intermediate', 'Interface Design', 'Turn ideas into screens.', ['Wireframes', 'Typography', 'Colour'], ['Wireframing', 'Typography and hierarchy', 'Colour and contrast', 'Prototyping']],
      ['Advanced', 'Systems and Validation', 'Scale and test your work.', ['Design systems', 'Usability testing', 'Handoff'], ['Design tokens', 'Component libraries', 'Usability testing', 'Developer handoff']],
    ],
  },
  {
    id: 'dsa',
    title: 'Data Structures and Algorithms',
    icon: 'Network',
    tagline: 'Think efficiently. Solve harder problems.',
    description: 'Build the problem-solving toolkit used in technical interviews and real systems.',
    courseIds: ['dsa-masterclass', 'calculus-visual'],
    stages: [
      ['Beginner', 'Complexity and Basics', 'Measure and compare solutions.', ['Big-O', 'Arrays', 'Strings'], ['Big-O notation', 'Arrays and strings', 'Hash maps']],
      ['Intermediate', 'Core Structures', 'Master the classics.', ['Stacks', 'Trees', 'Recursion'], ['Stacks and queues', 'Linked lists', 'Trees and BSTs', 'Recursion and backtracking']],
      ['Advanced', 'Graphs and Optimisation', 'Solve the hard problems.', ['Graphs', 'DP', 'Greedy'], ['Graph traversal', 'Shortest paths', 'Dynamic programming', 'Greedy strategies']],
    ],
  },
]

export const learningPaths = raw.map((p) => {
  const stages = build(p.id, p.stages)
  return { ...p, stages, lessonIds: stages.flatMap((s) => s.lessons.map((l) => l.id)) }
})

export const getPath = (id) => learningPaths.find((p) => p.id === id)
