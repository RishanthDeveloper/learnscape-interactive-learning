// Locally defined sample catalog. Instructors, courses and lessons are fictional demo content.

export const CATEGORIES = ['Programming', 'Mathematics', 'Science', 'Design', 'Business', 'Technology']
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

export const CATEGORY_META = {
  Programming: { icon: 'Code2', blurb: 'Write real software, from first loop to full apps.' },
  Mathematics: { icon: 'Sigma', blurb: 'Build intuition for the language of patterns.' },
  Science: { icon: 'FlaskConical', blurb: 'Understand how the physical and living world works.' },
  Design: { icon: 'PenTool', blurb: 'Craft interfaces people actually enjoy using.' },
  Business: { icon: 'Briefcase', blurb: 'Learn to build, launch and steer products.' },
  Technology: { icon: 'Cpu', blurb: 'Grasp the systems that power modern life.' },
}

// modules: [title, blurb, [lesson titles]]
const buildModules = (id, modules) =>
  modules.map(([title, blurb, lessons], mi) => ({
    id: `${id}-m${mi + 1}`,
    title,
    blurb,
    lessons: lessons.map((t, li) => ({
      id: `${id}-m${mi + 1}-l${li + 1}`,
      title: t,
      minutes: 12 + ((mi * 7 + li * 11) % 25),
    })),
  }))

const raw = [
  {
    id: 'modern-react',
    title: 'Modern React from Scratch',
    description:
      'Build interactive interfaces with components, state and hooks. You will go from JSX basics to a small multi-page app with routing and persistent state.',
    category: 'Programming',
    difficulty: 'Intermediate',
    featured: true,
    instructor: { name: 'Meera Iyer', title: 'Senior Frontend Engineer', bio: 'Meera has spent a decade building design-system-driven web apps and loves teaching component thinking.' },
    outcomes: ['Model UI as a tree of reusable components', 'Manage state with hooks and context', 'Ship a routed, persisted single-page app'],
    skills: ['React', 'Hooks', 'Routing'],
    thumb: { from: '#6d28d9', to: '#a78bfa', icon: 'Atom' },
    modules: [
      ['Thinking in Components', 'Break a design into small, composable pieces.', ['JSX and rendering', 'Props and composition', 'Lists, keys and conditional UI']],
      ['State and Effects', 'Make interfaces respond to people and data.', ['useState in depth', 'useEffect and cleanup', 'Custom hooks', 'Context for shared state']],
      ['Building the App', 'Combine everything into a real project.', ['Routing with React Router', 'Forms and validation', 'Persisting to localStorage']],
    ],
  },
  {
    id: 'java-essentials',
    title: 'Java Programming Essentials',
    description:
      'Learn Java the way professionals use it: strong typing, object-oriented design and the standard collections library, with hands-on exercises throughout.',
    category: 'Programming',
    difficulty: 'Beginner',
    instructor: { name: 'Daniel Okafor', title: 'Backend Engineer & Lecturer', bio: 'Daniel teaches programming fundamentals and has mentored hundreds of first-time Java developers.' },
    outcomes: ['Write and run Java programs confidently', 'Design with classes, interfaces and inheritance', 'Use collections and exceptions correctly'],
    skills: ['Java', 'OOP', 'Collections'],
    thumb: { from: '#b45309', to: '#f59e0b', icon: 'Coffee' },
    modules: [
      ['Java Foundations', 'Syntax, types and control flow.', ['Setting up the JDK', 'Variables and data types', 'Conditions and loops']],
      ['Object-Oriented Java', 'Model the world with classes.', ['Classes and objects', 'Inheritance and polymorphism', 'Interfaces and abstract classes']],
      ['Collections and Errors', 'Work with data safely.', ['Lists, sets and maps', 'Exceptions in practice', 'A small console project']],
    ],
  },
  {
    id: 'python-everyone',
    title: 'Python for Everyone',
    description:
      'A friendly, project-based introduction to Python. Learn to automate tasks, work with files and think computationally, no prior experience required.',
    category: 'Programming',
    difficulty: 'Beginner',
    featured: true,
    instructor: { name: 'Sofia Marchetti', title: 'Data Engineer & Educator', bio: 'Sofia turns messy real-world problems into approachable Python lessons.' },
    outcomes: ['Write clear Python scripts', 'Work with lists, dictionaries and files', 'Automate a repetitive task end to end'],
    skills: ['Python', 'Scripting', 'Problem solving'],
    thumb: { from: '#0e7490', to: '#22d3ee', icon: 'Terminal' },
    modules: [
      ['Hello, Python', 'Your first programs.', ['Installing and running Python', 'Variables, numbers and strings', 'Making decisions']],
      ['Data Structures', 'Organise information.', ['Lists and tuples', 'Dictionaries and sets', 'Loops and comprehensions']],
      ['Real-World Python', 'Apply it to practical tasks.', ['Functions and modules', 'Reading and writing files', 'Automating a task']],
    ],
  },
  {
    id: 'dsa-masterclass',
    title: 'Data Structures & Algorithms Masterclass',
    description:
      'Master the structures and techniques behind efficient software, from Big-O analysis to graphs and dynamic programming.',
    category: 'Programming',
    difficulty: 'Advanced',
    instructor: { name: 'Kenji Watanabe', title: 'Staff Software Engineer', bio: 'Kenji coaches engineers on algorithmic thinking and has written problem sets used in university courses.' },
    outcomes: ['Analyse time and space complexity', 'Choose the right data structure for a problem', 'Solve graph and dynamic-programming problems'],
    skills: ['Big-O', 'Graphs', 'Dynamic programming'],
    thumb: { from: '#be123c', to: '#fb7185', icon: 'Network' },
    modules: [
      ['Analysis and Arrays', 'Measure what matters.', ['Big-O notation', 'Arrays and two pointers', 'Sorting and searching']],
      ['Linked Structures', 'Pointers, trees and heaps.', ['Linked lists and stacks', 'Trees and traversals', 'Heaps and priority queues']],
      ['Graphs and DP', 'Tackle harder problems.', ['Graph representations', 'BFS, DFS and shortest paths', 'Dynamic programming patterns', 'Interview-style practice']],
    ],
  },
  {
    id: 'calculus-visual',
    title: 'Calculus Made Visual',
    description:
      'See limits, derivatives and integrals as geometry in motion. Every idea is built from pictures first, then formalised.',
    category: 'Mathematics',
    difficulty: 'Intermediate',
    instructor: { name: 'Dr. Priya Nair', title: 'Mathematics Lecturer', bio: 'Priya specialises in making abstract mathematics tangible through visual reasoning.' },
    outcomes: ['Interpret derivatives as rates of change', 'Compute basic integrals and areas', 'Apply calculus to optimisation problems'],
    skills: ['Limits', 'Derivatives', 'Integrals'],
    thumb: { from: '#1d4ed8', to: '#60a5fa', icon: 'Sigma' },
    modules: [
      ['Limits and Change', 'What happens as things get close.', ['Intuition for limits', 'Continuity', 'Average vs instantaneous change']],
      ['Derivatives', 'The mathematics of slopes.', ['Derivative rules', 'Chain rule in pictures', 'Optimisation problems']],
      ['Integrals', 'Accumulating change.', ['Area under a curve', 'The fundamental theorem', 'Applications of integration']],
    ],
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra Intuition',
    description:
      'Vectors, matrices and transformations explained through geometry, preparing you for graphics, data work and engineering.',
    category: 'Mathematics',
    difficulty: 'Advanced',
    instructor: { name: 'Dr. Lucas Ferreira', title: 'Applied Mathematician', bio: 'Lucas bridges pure mathematics and engineering practice in his teaching.' },
    outcomes: ['Think of matrices as transformations', 'Solve linear systems', 'Use eigenvectors and eigenvalues'],
    skills: ['Vectors', 'Matrices', 'Eigenvalues'],
    thumb: { from: '#7e22ce', to: '#e879f9', icon: 'Grid3x3' },
    modules: [
      ['Vectors and Spaces', 'The building blocks.', ['Vectors and operations', 'Span and basis', 'Dot products']],
      ['Matrices as Maps', 'Transformations of space.', ['Matrix multiplication', 'Determinants', 'Solving linear systems']],
      ['Eigen-Thinking', 'Directions that stay put.', ['Eigenvectors and eigenvalues', 'Diagonalisation', 'Applications']],
    ],
  },
  {
    id: 'physics-everyday',
    title: 'Physics of Everyday Things',
    description:
      'Why does a spinning top stay up? How does a microwave heat food? Explore core physics through objects you already know.',
    category: 'Science',
    difficulty: 'Beginner',
    instructor: { name: 'Hannah Lindqvist', title: 'Physics Educator', bio: 'Hannah runs science communication workshops and loves kitchen-table experiments.' },
    outcomes: ['Explain motion with forces and energy', 'Understand heat, light and waves', 'Run simple experiments at home'],
    skills: ['Mechanics', 'Energy', 'Waves'],
    thumb: { from: '#047857', to: '#34d399', icon: 'Orbit' },
    modules: [
      ['Motion and Forces', 'Newton in the real world.', ['Speed, velocity and acceleration', 'Forces and friction', 'Momentum and collisions']],
      ['Energy and Heat', 'Where energy goes.', ['Kinetic and potential energy', 'Heat and temperature', 'Efficiency']],
      ['Light and Waves', 'Signals everywhere.', ['Waves and sound', 'Light and colour', 'Electricity basics']],
    ],
  },
  {
    id: 'intro-genetics',
    title: 'Introduction to Genetics',
    description:
      'From Mendel\'s peas to modern genomics: understand inheritance, DNA and how traits pass between generations.',
    category: 'Science',
    difficulty: 'Intermediate',
    instructor: { name: 'Dr. Rohan Mehta', title: 'Molecular Biologist', bio: 'Rohan researches gene regulation and enjoys making biology feel like detective work.' },
    outcomes: ['Predict inheritance patterns', 'Describe how DNA encodes information', 'Read a basic pedigree chart'],
    skills: ['Heredity', 'DNA', 'Genomics'],
    thumb: { from: '#0f766e', to: '#2dd4bf', icon: 'Dna' },
    modules: [
      ['Classical Genetics', 'Patterns of inheritance.', ['Mendel and dominance', 'Punnett squares', 'Pedigree analysis']],
      ['DNA and Expression', 'From code to protein.', ['Structure of DNA', 'Transcription and translation', 'Mutations']],
      ['Genomes Today', 'Modern tools.', ['Sequencing technologies', 'Genes and health', 'Ethical questions']],
    ],
  },
  {
    id: 'ui-ux-fundamentals',
    title: 'UI/UX Design Fundamentals',
    description:
      'Learn the full design loop: research, wireframes, visual design and usability testing. Finish with a case-study-ready project.',
    category: 'Design',
    difficulty: 'Beginner',
    featured: true,
    instructor: { name: 'Isabel Moreau', title: 'Lead Product Designer', bio: 'Isabel has shipped consumer products at startups and mentors early-career designers.' },
    outcomes: ['Run lightweight user research', 'Create wireframes and prototypes', 'Apply visual hierarchy and typography'],
    skills: ['Research', 'Wireframing', 'Visual design'],
    thumb: { from: '#c026d3', to: '#f0abfc', icon: 'PenTool' },
    modules: [
      ['Understanding Users', 'Design starts with people.', ['What is UX?', 'Interviews and personas', 'Defining the problem']],
      ['Structure and Flow', 'Plan before you polish.', ['User flows', 'Wireframing', 'Prototyping']],
      ['Visual Craft', 'Make it clear and beautiful.', ['Typography and colour', 'Layout and spacing', 'Usability testing']],
    ],
  },
  {
    id: 'design-systems',
    title: 'Design Systems in Practice',
    description:
      'Create scalable design languages: tokens, components and documentation that keep large products consistent.',
    category: 'Design',
    difficulty: 'Advanced',
    instructor: { name: 'Tomás Alvarez', title: 'Design Systems Lead', bio: 'Tomás builds component libraries used across multi-team product organisations.' },
    outcomes: ['Define design tokens', 'Architect a component library', 'Document and govern a system'],
    skills: ['Tokens', 'Components', 'Governance'],
    thumb: { from: '#4338ca', to: '#818cf8', icon: 'Layers' },
    modules: [
      ['Foundations', 'Tokens and principles.', ['Why systems matter', 'Colour and type tokens', 'Spacing and grids']],
      ['Components', 'Reusable building blocks.', ['Anatomy of a component', 'Variants and states', 'Accessibility built in']],
      ['Scaling', 'Adoption across teams.', ['Documentation', 'Versioning and governance', 'Measuring adoption']],
    ],
  },
  {
    id: 'startup-strategy',
    title: 'Startup Strategy Basics',
    description:
      'Learn how founders find a problem worth solving, validate it cheaply and build a business model that can grow.',
    category: 'Business',
    difficulty: 'Beginner',
    instructor: { name: 'Nadia Rahman', title: 'Founder & Startup Advisor', bio: 'Nadia has co-founded two companies and advises early-stage teams on strategy.' },
    outcomes: ['Validate an idea with real customers', 'Sketch a lean business model', 'Plan early traction experiments'],
    skills: ['Validation', 'Business models', 'Traction'],
    thumb: { from: '#c2410c', to: '#fb923c', icon: 'Rocket' },
    modules: [
      ['Finding the Problem', 'Start with real pain.', ['Spotting opportunities', 'Customer discovery', 'Problem statements']],
      ['Business Models', 'How value turns into revenue.', ['Lean canvas', 'Pricing basics', 'Unit economics']],
      ['Getting Traction', 'First customers.', ['Building an MVP', 'Early channels', 'Measuring progress']],
    ],
  },
  {
    id: 'product-management',
    title: 'Product Management Essentials',
    description:
      'Understand the PM role: prioritisation, roadmaps, working with engineering and design, and measuring success.',
    category: 'Business',
    difficulty: 'Intermediate',
    instructor: { name: 'Arjun Kapoor', title: 'Group Product Manager', bio: 'Arjun has led product teams across fintech and consumer apps.' },
    outcomes: ['Prioritise with clear frameworks', 'Write crisp product requirements', 'Define metrics that matter'],
    skills: ['Prioritisation', 'Roadmaps', 'Metrics'],
    thumb: { from: '#0369a1', to: '#38bdf8', icon: 'Target' },
    modules: [
      ['The PM Role', 'Scope and responsibilities.', ['What PMs actually do', 'Discovery vs delivery', 'Stakeholder alignment']],
      ['Planning', 'Decide what to build.', ['Prioritisation frameworks', 'Roadmaps that work', 'Writing requirements']],
      ['Measuring Impact', 'Prove it worked.', ['Choosing metrics', 'Experiments', 'Iterating on feedback']],
    ],
  },
  {
    id: 'cloud-basics',
    title: 'Cloud Computing Basics',
    description:
      'Understand how the cloud works: compute, storage, networking and deployment models, in vendor-neutral terms.',
    category: 'Technology',
    difficulty: 'Beginner',
    instructor: { name: 'Chen Wei', title: 'Cloud Architect', bio: 'Chen designs cloud platforms and explains infrastructure without the jargon.' },
    outcomes: ['Explain IaaS, PaaS and SaaS', 'Describe core cloud building blocks', 'Reason about cost and reliability'],
    skills: ['Compute', 'Storage', 'Networking'],
    thumb: { from: '#0284c7', to: '#7dd3fc', icon: 'Cloud' },
    modules: [
      ['Cloud Concepts', 'The big picture.', ['What is the cloud?', 'Service and deployment models', 'Regions and availability']],
      ['Core Services', 'The building blocks.', ['Virtual machines and containers', 'Storage options', 'Networking essentials']],
      ['Operating in the Cloud', 'Run it well.', ['Monitoring and scaling', 'Cost awareness', 'Deploying an app']],
    ],
  },
  {
    id: 'cyber-fundamentals',
    title: 'Cybersecurity Fundamentals',
    description:
      'Learn how systems are defended: threat modelling, secure habits, cryptography basics and incident response.',
    category: 'Technology',
    difficulty: 'Intermediate',
    instructor: { name: 'Grace Whitfield', title: 'Security Analyst', bio: 'Grace works in defensive security and trains teams in practical safe-computing habits.' },
    outcomes: ['Identify common threats', 'Apply secure authentication practices', 'Outline an incident response plan'],
    skills: ['Threat modelling', 'Cryptography', 'Defence'],
    thumb: { from: '#15803d', to: '#4ade80', icon: 'ShieldCheck' },
    modules: [
      ['Security Mindset', 'Think like a defender.', ['Threats and attackers', 'The CIA triad', 'Threat modelling']],
      ['Protecting Systems', 'Practical defences.', ['Authentication and passwords', 'Encryption basics', 'Network defences']],
      ['Responding', 'When things go wrong.', ['Detecting incidents', 'Response playbooks', 'Building a security culture']],
    ],
  },
]

const SHORT = {
  'modern-react': 'Modern React', 'java-essentials': 'Java', 'python-everyone': 'Python',
  'dsa-masterclass': 'DSA', 'calculus-visual': 'Calculus', 'linear-algebra': 'Linear Algebra',
  'physics-everyday': 'Physics', 'intro-genetics': 'Genetics', 'ui-ux-fundamentals': 'UI/UX Design',
  'design-systems': 'Design Systems', 'startup-strategy': 'Startup Strategy',
  'product-management': 'Product Mgmt', 'cloud-basics': 'Cloud Basics', 'cyber-fundamentals': 'Cybersecurity',
}

export const courses = raw.map(({ modules, ...c }) => {
  const mods = buildModules(c.id, modules)
  const lessons = mods.flatMap((m) => m.lessons)
  const minutes = lessons.reduce((s, l) => s + l.minutes, 0)
  return {
    ...c,
    slug: c.id,
    short: SHORT[c.id] ?? c.title,
    modules: mods,
    lessonCount: lessons.length,
    totalMinutes: minutes,
    duration: `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`,
  }
})

export const getCourse = (slug) => courses.find((c) => c.slug === slug)
export const allLessons = (course) => course.modules.flatMap((m) => m.lessons)
export const findLesson = (course, lessonId) => {
  for (const m of course.modules) {
    const l = m.lessons.find((x) => x.id === lessonId)
    if (l) return { lesson: l, module: m }
  }
  return null
}
