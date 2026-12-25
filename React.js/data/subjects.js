const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Algebra, geometry, calculus and more.",
    topics: [
      { title: "Algebra", content: "Algebra involves variables and equations. Key concepts: solving linear equations, quadratic formula, factoring polynomials, and systems of equations." },
      { title: "Geometry", content: "Geometry covers shapes, angles, and proofs. Key concepts: Pythagorean theorem, area and volume formulas, congruence, and similarity." },
      { title: "Calculus", content: "Calculus studies change and motion. Key concepts: limits, derivatives, integrals, and the fundamental theorem of calculus." },
    ],
    questions: [
      { id: 1, text: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4", difficulty: "easy" },
      { id: 2, text: "Solve: 3x = 12", options: ["x=2", "x=3", "x=4", "x=5"], answer: "x=4", difficulty: "easy" },
      { id: 3, text: "What is the area of a circle with radius 7? (π≈3.14)", options: ["43.96", "153.86", "21.98", "49"], answer: "153.86", difficulty: "medium" },
      { id: 4, text: "What is the derivative of x²?", options: ["x", "2x", "2", "x³"], answer: "2x", difficulty: "medium" },
      { id: 5, text: "Simplify: (x²)(x³)", options: ["x⁵", "x⁶", "2x⁵", "x"], answer: "x⁵", difficulty: "easy" },
      { id: 6, text: "What is √144?", options: ["11", "12", "13", "14"], answer: "12", difficulty: "easy" },
      { id: 7, text: "What is the sum of angles in a triangle?", options: ["90°", "180°", "270°", "360°"], answer: "180°", difficulty: "easy" },
      { id: 8, text: "Solve: x² - 5x + 6 = 0", options: ["x=2,3", "x=1,6", "x=-2,-3", "x=3,4"], answer: "x=2,3", difficulty: "hard" },
      { id: 9, text: "What is the integral of 2x?", options: ["x²+C", "2x²+C", "x+C", "2+C"], answer: "x²+C", difficulty: "hard" },
      { id: 10, text: "What is 5! (5 factorial)?", options: ["20", "60", "120", "240"], answer: "120", difficulty: "medium" },
    ],
  },
  {
    id: "science",
    name: "Science",
    description: "Physics, chemistry, biology and more.",
    topics: [
      { title: "Physics", content: "Physics studies matter and energy. Key concepts: Newton's laws, energy conservation, waves, electricity, and magnetism." },
      { title: "Chemistry", content: "Chemistry studies matter and its transformations. Key concepts: periodic table, chemical bonds, reactions, acids and bases, and stoichiometry." },
      { title: "Biology", content: "Biology studies living organisms. Key concepts: cell structure, genetics, evolution, ecosystems, and human body systems." },
    ],
    questions: [
      { id: 1, text: "What is Newton's first law?", options: ["F=ma", "Objects at rest stay at rest unless acted upon", "Every action has a reaction", "Energy is conserved"], answer: "Objects at rest stay at rest unless acted upon", difficulty: "easy" },
      { id: 2, text: "What is the chemical symbol for water?", options: ["WA", "H2O", "HO2", "W"], answer: "H2O", difficulty: "easy" },
      { id: 3, text: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], answer: "Mitochondria", difficulty: "easy" },
      { id: 4, text: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], answer: "6", difficulty: "medium" },
      { id: 5, text: "What force keeps planets in orbit?", options: ["Magnetic force", "Nuclear force", "Gravity", "Friction"], answer: "Gravity", difficulty: "easy" },
      { id: 6, text: "What is the speed of light?", options: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10¹⁰ m/s", "3×10⁴ m/s"], answer: "3×10⁸ m/s", difficulty: "medium" },
      { id: 7, text: "What gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: "Carbon Dioxide", difficulty: "easy" },
      { id: 8, text: "What is the pH of a neutral solution?", options: ["0", "7", "14", "5"], answer: "7", difficulty: "medium" },
      { id: 9, text: "What is the formula for force?", options: ["F=mv", "F=ma", "F=mg", "F=mc²"], answer: "F=ma", difficulty: "medium" },
      { id: 10, text: "How many chromosomes do humans have?", options: ["23", "44", "46", "48"], answer: "46", difficulty: "hard" },
    ],
  },
];

export default subjects;
