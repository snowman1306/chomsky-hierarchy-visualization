// Language data for classification
const languageData = {
  'a^n b^n': {
    type: 'Type 2 Context-Free Languages',
    reasoning: 'The language {a^n b^n | n >= 0} requires matching the number of a\'s with b\'s, which can be done using a stack to count a\'s and then match them with b\'s.',
    context: 'This is a classic example of a context-free language that cannot be expressed by regular expressions due to the need for counting and matching.',
    properties: [
      'Machine: Pushdown Automaton (PDA)',
      'Memory: A stack — Last-In First-Out auxiliary memory',
      'Grammar: Context-Free Grammar (CFG)'
    ]
  },
  'a^n b^n c^n': {
    type: 'Type 1 Context-Sensitive Languages',
    reasoning: 'Patterns like a^n b^n c^n require keeping three counts in sync, which needs more than a single stack.',
    context: 'This is a standard example used to show the boundary between Context-Free and Context-Sensitive languages.',
    properties: [
      'Machine: Linear Bounded Automaton (LBA)',
      'Memory: Bounded tape (n)',
      'Grammar: Context-Sensitive Grammar (CSG)'
    ]
  },
  'even-a': {
    type: 'Type 3 Regular Languages',
    reasoning: 'The language of strings with an even number of a\'s can be recognized by a finite automaton with two states: even and odd.',
    context: 'Regular languages are the simplest class and can be described by regular expressions without needing additional memory.',
    properties: [
      'Machine: Finite Automaton (FA)',
      'Memory: None (finite states)',
      'Grammar: Regular Grammar (Type 3)'
    ]
  },
  'palindromes': {
    type: 'Type 2 Context-Free Languages',
    reasoning: 'Palindromes over {a,b} require matching characters in reverse order, which can be achieved using a stack.',
    context: 'This demonstrates the power of context-free languages in handling symmetric structures.',
    properties: [
      'Machine: Pushdown Automaton (PDA)',
      'Memory: Stack (LIFO)',
      'Grammar: Context-Free Grammar (CFG)'
    ]
  },
  'copy': {
    type: 'Type 1 Context-Sensitive Languages',
    reasoning: 'The copy language {ww | w is any string} requires comparing two arbitrary length strings, which needs more than a stack.',
    context: 'This language demonstrates the limitations of context-free languages and the power of context-sensitive ones.',
    properties: [
      'Machine: Linear Bounded Automaton (LBA)',
      'Memory: Bounded tape (n)',
      'Grammar: Context-Sensitive Grammar (CSG)'
    ]
  },
  'turing': {
    type: 'Type 0 Recursively Enumerable Languages',
    reasoning: 'Turing machine languages represent the most general class, including problems like the halting problem.',
    context: 'This class represents the boundary of computable languages and includes undecidable problems.',
    properties: [
      'Machine: Turing Machine (TM)',
      'Memory: Unbounded tape — unlimited read/write memory',
      'Grammar: Unrestricted (Phrase-Structure) Grammars'
    ]
  },
  'ab-pattern': {
    type: 'Type 3 Regular Languages',
    reasoning: 'The pattern (ab)* can be expressed as a regular expression and recognized by a finite automaton.',
    context: 'Regular patterns like this are commonly used in lexical analysis and text processing.',
    properties: [
      'Machine: DFA / NFA',
      'Memory: None (finite states)',
      'Grammar: Regular Grammar (Type 3)'
    ]
  },
  'parentheses': {
    type: 'Type 2 Context-Free Languages',
    reasoning: 'Balanced parentheses require matching opening and closing symbols, which is a perfect use case for a stack.',
    context: 'This is fundamental to parsing nested structures in programming languages and mathematical expressions.',
    properties: [
      'Machine: Pushdown Automaton (PDA)',
      'Memory: Stack (LIFO)',
      'Grammar: Context-Free Grammar (CFG)'
    ]
  }
};

// Comparison table (left drawer)
const comparisonRows = [
  { feature: '⚙️Grammar Type', reg: 'Type 3 (Regular)', cf: 'Type 2 (CFG)', cs: 'Type 1 (CSG)', re: 'Type 0 (Unrestricted)' },
  { feature: '📐Production Rules', reg: 'A→aB or A→a', cf: 'A→α (single NT)', cs: 'αAβ→αγβ non-contracting', re: 'α→β (no restriction)' },
  { feature: '🤖Machine Model', reg: 'DFA / NFA', cf: 'Pushdown Automaton', cs: 'Linear Bounded Auto.', re: 'Turing Machine' },
  { feature: '💾Memory', reg: 'None (finite states)', cf: 'Stack (LIFO)', cs: 'Bounded tape O(n)', re: 'Unbounded tape ∞' },
  { feature: '⚡Expressive Power', reg: 'Weakest', cf: 'Moderate', cs: 'Strong', re: 'Maximum' },
  { feature: '🔬Example Language', reg: 'aⁿ, (ab)*', cf: 'aⁿbⁿ, palindromes', cs: 'aⁿbⁿcⁿ, copy lang', re: 'Halting Problem, L_u' },
  { feature: '🔒Closed under ∩', reg: '✓ Yes', cf: '✗ No', cs: '✓ Yes', re: '✓ Yes' },
  { feature: '🔒Closed under ∁', reg: '✓ Yes', cf: '✗ No', cs: '✓ Yes', re: '✗ No' },
  { feature: '❓Membership', reg: 'O(n) decidable', cf: 'O(n³) CYK', cs: 'PSPACE-complete', re: 'Semi-decidable only' },
  { feature: '🚫Key Limitation', reg: 'No counting/nesting', cf: 'No 3+ symbol count', cs: 'PSPACE membership', re: 'May loop forever' },
  { feature: '📏Pumping Lemma', reg: '∃p: pump y in xyz', cf: '∃p: pump v,y uvxyz', cs: 'No standard PL', re: 'No pumping lemma' },
  { feature: '🏗️Applications', reg: 'Lexers, regex, filters', cf: 'Parsers, compilers', cs: 'NLP, PSPACE probs', re: 'Computability theory' }
];

// Detailed language information (exact + topic-parity across all four classes)
const languageDetails = {
  reg: {
    title: 'Regular Languages',
    type: 'Type 3',
    sections: [
      {
        title: 'Definition',
        content: 'A language L is regular if it can be recognised by a Deterministic Finite Automaton (DFA), or equivalently described by a regular expression. These are the simplest formal languages, requiring only a finite number of internal states — no additional memory.'
      },
      {
        title: 'Machine & Grammar Model',
        points: [
          'Grammar Type: Right-linear or Left-linear Grammars',
          'Machine Model: Finite Automaton (DFA / NFA)',
          'Production Rule Form: A → aB or A → a',
          'Memory Model: None — only the current finite state'
        ]
      },
      {
        title: 'Visual Representations',
        points: [
          '<pre>Finite Automaton — accepts even number of a\\\'s\\n\\n→ start\\na→q1    q0\\n✓ Accept\\n\\n  a   ⇄   a\\n\\n  x\\n\\na→q0    q1\\n✗ Reject\\n\\nq0 = even count (accepting), q1 = odd count (rejecting). Only two states needed.</pre>'
        ]
      },
      {
        title: 'Expressive Power — Chomsky Hierarchy',
        points: [
          'Regular (Type 3)',
          'Context-Free (Type 2)',
          'Context-Sensitive (Type 1)',
          'Rec. Enumerable (Type 0)',
          'Highlighted = current class'
        ]
      },
      {
        title: 'Property Profile',
        points: [
          'Expressive Power: Low',
          'Memory Usage: None',
          'Grammar Flexibility: Low',
          'Decidability: Full'
        ]
      },
      {
        title: 'Example Languages',
        points: [
          'aⁿ (all repetitions of a)',
          "Strings with even # of a's",
          'L = {w | w ends in "ab"}',
          '(ab)* · a*b*',
          'Lexical tokens in compilers'
        ]
      },
      {
        title: 'Key Properties',
        points: [
          'Decidability: Membership, Emptiness, Finiteness, Equivalence — all decidable',
          'Pumping Lemma: ∃p: w∈L, |w|≥p → xyz, |xy|≤p, |y|≥1, xyⁿz∈L ∀n≥0',
          'Closure: Closed under all Boolean and regular operations',
          'Minimal DFA: Unique up to isomorphism for each regular language'
        ]
      },
      {
        title: 'Closure Properties',
        content: 'Union ✓ Intersection ✓ Complement ✓ Concatenation ✓ Kleene Star ✓ Reversal ✓'
      },
      {
        title: 'Limitations',
        content: 'Cannot recognise languages requiring counting or balanced nesting. aⁿbⁿ is NOT regular.'
      },
      {
        title: 'Applications',
        content: 'Lexical analysis (tokenisers), Regex pattern matching, Network packet filters'
      },
      {
        title: 'Theoretical Laws & Theorems',
        content: 'Myhill-Nerode: L is regular iff it has finitely many ≡_L classes. Pumping Lemma: ∃p: every w∈L with |w|≥p → split xyz, |xy|≤p, |y|≥1, xyⁿz∈L.'
      },
      {
        title: 'Position in Hierarchy',
        content: 'Regular languages form the innermost core. Every regular language is also context-free, but not vice versa.'
      }
    ]
  },
  cf: {
    title: 'Context-Free Languages',
    type: 'Type 2',
    sections: [
      {
        title: 'Definition',
        content: 'A language L is context-free if it can be generated by a Context-Free Grammar (CFG), and equivalently recognised by a Pushdown Automaton (PDA). Context-free languages capture recursive/nested structure using a stack.'
      },
      {
        title: 'Machine & Grammar Model',
        points: [
          'Grammar Type: Context-Free Grammar (CFG)',
          'Machine Model: Pushdown Automaton (PDA)',
          'Production Rule Form: A → α (single non-terminal on the left)',
          'Memory Model: Stack (LIFO)'
        ]
      },
      {
        title: 'Visual Representations',
        points: [
          '<pre>Pushdown Automaton (intuition)\\n- Reads input left to right\\n- Pushes symbols while “opening”\\n- Pops symbols while “closing”\\n\\nClassic: balanced parentheses</pre>'
        ]
      },
      {
        title: 'Expressive Power — Chomsky Hierarchy',
        points: [
          'Regular (Type 3)',
          'Context-Free (Type 2)',
          'Context-Sensitive (Type 1)',
          'Rec. Enumerable (Type 0)',
          'Highlighted = current class'
        ]
      },
      {
        title: 'Property Profile',
        points: [
          'Expressive Power: Medium',
          'Memory Usage: Stack',
          'Grammar Flexibility: Medium',
          'Decidability: Membership decidable'
        ]
      },
      {
        title: 'Example Languages',
        points: [
          'aⁿbⁿ',
          'balanced parentheses',
          'palindromes over {a,b}',
          'well-formed arithmetic expressions'
        ]
      },
      {
        title: 'Key Properties',
        points: [
          'Membership is decidable (e.g., CYK / Earley)',
          'Closed under union, concatenation, Kleene star',
          'Not closed under intersection and complement (in general)'
        ]
      },
      {
        title: 'Closure Properties',
        content: 'Union ✓ Concatenation ✓ Kleene Star ✓   (Intersection ✗ Complement ✗)'
      },
      {
        title: 'Limitations',
        content: 'Cannot enforce multiple independent counts (e.g., aⁿbⁿcⁿ is NOT context-free).'
      },
      {
        title: 'Applications',
        content: 'Parsers, compilers (syntax), structured document formats, nested protocol formats'
      },
      {
        title: 'Theoretical Laws & Theorems',
        content: 'Pumping Lemma for CFLs (uvwxy form). Ambiguity: some CFLs are inherently ambiguous.'
      },
      {
        title: 'Position in Hierarchy',
        content: 'Every regular language is context-free, but there are context-free languages that are not regular.'
      }
    ]
  },
  cs: {
    title: 'Context-Sensitive Languages',
    type: 'Type 1',
    sections: [
      {
        title: 'Definition',
        content: 'A language L is context-sensitive if it can be generated by a Context-Sensitive Grammar (CSG) and recognised by a Linear Bounded Automaton (LBA). It can express dependencies requiring bounded tape proportional to the input.'
      },
      {
        title: 'Machine & Grammar Model',
        points: [
          'Grammar Type: Context-Sensitive Grammar (CSG)',
          'Machine Model: Linear Bounded Automaton (LBA)',
          'Production Rule Form: αAβ → αγβ (non-contracting)',
          'Memory Model: Bounded tape O(n)'
        ]
      },
      {
        title: 'Visual Representations',
        points: [
          '<pre>Linear Bounded Automaton\\n- Turing-machine-like\\n- Tape is bounded by a linear function of input size\\n- Can compare and synchronize multiple segments</pre>'
        ]
      },
      {
        title: 'Expressive Power — Chomsky Hierarchy',
        points: [
          'Regular (Type 3)',
          'Context-Free (Type 2)',
          'Context-Sensitive (Type 1)',
          'Rec. Enumerable (Type 0)',
          'Highlighted = current class'
        ]
      },
      {
        title: 'Property Profile',
        points: [
          'Expressive Power: High',
          'Memory Usage: Bounded tape',
          'Grammar Flexibility: High',
          'Decidability: Membership decidable (PSPACE-complete)'
        ]
      },
      {
        title: 'Example Languages',
        points: [
          'aⁿbⁿcⁿ',
          'copy language (ww)'
        ]
      },
      {
        title: 'Key Properties',
        points: [
          'Closed under complement',
          'Membership is PSPACE-complete'
        ]
      },
      {
        title: 'Closure Properties',
        content: 'Union ✓ Intersection ✓ Complement ✓ Concatenation ✓'
      },
      {
        title: 'Limitations',
        content: 'Complexity: membership can be very expensive (PSPACE).'
      },
      {
        title: 'Applications',
        content: 'NLP with agreement constraints, bounded-memory verification tasks, some static analyses'
      },
      {
        title: 'Theoretical Laws & Theorems',
        content: 'Immerman–Szelepcsényi theorem implies closure under complement (for NSPACE(n) classes).'
      },
      {
        title: 'Position in Hierarchy',
        content: 'Every context-free language is context-sensitive, but not vice versa.'
      }
    ]
  },
  re: {
    title: 'Recursively Enumerable Languages',
    type: 'Type 0',
    sections: [
      {
        title: 'Definition',
        content: 'A language L is recursively enumerable if there exists a Turing machine that accepts every string in L — and either rejects or loops forever on strings not in L. Unrestricted grammars can rewrite any string to any other string.'
      },
      {
        title: 'Machine & Grammar Model',
        points: [
          'Grammar Type: Unrestricted (Phrase-Structure) Grammars',
          'Machine Model: Turing Machine (TM)',
          'Production Rule Form: α → β (no restriction)',
          'Memory Model: Unbounded tape ∞'
        ]
      },
      {
        title: 'Visual Representations',
        points: [
          '<pre>Turing Machine (intuition)\\n- Finite control + read/write tape\\n- Tape is unbounded\\n- May not halt on some inputs</pre>'
        ]
      },
      {
        title: 'Expressive Power — Chomsky Hierarchy',
        points: [
          'Regular (Type 3)',
          'Context-Free (Type 2)',
          'Context-Sensitive (Type 1)',
          'Rec. Enumerable (Type 0)',
          'Highlighted = current class'
        ]
      },
      {
        title: 'Property Profile',
        points: [
          'Expressive Power: Maximum',
          'Memory Usage: Unbounded',
          'Grammar Flexibility: Maximum',
          'Decidability: Semi only'
        ]
      },
      {
        title: 'Example Languages',
        points: [
          'Halting Problem, L_u',
          'Post Correspondence Problem',
          'Diophantine equation solutions'
        ]
      },
      {
        title: 'Key Properties',
        points: [
          'Semi-decidable: accepts members; may loop forever on non-members',
          'Not closed under complement'
        ]
      },
      {
        title: 'Closure Properties',
        content: 'Union ✓ Intersection ✓ Concatenation ✓ Kleene Star ✓   (Complement ✗)'
      },
      {
        title: 'Limitations',
        content: 'Not all RE languages are decidable. Membership is only semi-decidable — the machine may loop forever.'
      },
      {
        title: 'Applications',
        content: 'Computability theory, undecidability proofs, foundations of verification'
      },
      {
        title: 'Theoretical Laws & Theorems',
        content: 'Church–Turing Thesis. Rice’s theorem: every non-trivial semantic property of TM-computed languages is undecidable.'
      },
      {
        title: 'Position in Hierarchy',
        content: 'Type 0 is the outermost class; it contains all languages recognised by a Turing machine.'
      }
    ]
  }
};

// DOM elements
const compareBtn = document.getElementById('compareBtn');
const classifyBtn = document.getElementById('classifyBtn');
const comparisonPanel = document.getElementById('comparisonPanel');
const classifierPanel = document.getElementById('classifierPanel');
const closeComparison = document.getElementById('closeComparison');
const closeClassifier = document.getElementById('closeClassifier');
const circles = document.querySelectorAll('.hierarchy-circle');
const ringLabelBtns = document.querySelectorAll('.ring-outside-label');
const exampleBtns = document.querySelectorAll('.example-btn');
const classifyBtnAction = document.getElementById('classifyBtnAction');
const languageInput = document.getElementById('languageInput');
const classifierResults = document.getElementById('classifierResults');
const viewDetailBtn = document.getElementById('viewDetailBtn');
const detailModal = document.getElementById('detailModal');
const closeDetail = document.getElementById('closeDetail');
const modalBody = document.getElementById('modalBody');
const comparisonTable = document.getElementById('comparisonTable');
const resultTypePill = document.getElementById('resultTypePill');

// Legacy derivation-tree variables (feature removed; keep nulls to avoid runtime ReferenceErrors)
const derivationTreeSection = null;
const speedSlider = null;
const speedDisplay = null;
const pauseBtn = null;
const derivationSvg = null;
const stepList = null;

// Panel controls
compareBtn?.addEventListener('click', () => {
  comparisonPanel.classList.add('active');
  classifierPanel.classList.remove('active');
  compareBtn.setAttribute('aria-expanded', 'true');
  classifyBtn.setAttribute('aria-expanded', 'false');
});

classifyBtn?.addEventListener('click', () => {
  classifierPanel.classList.add('active');
  comparisonPanel.classList.remove('active');
  classifyBtn.setAttribute('aria-expanded', 'true');
  compareBtn.setAttribute('aria-expanded', 'false');
});

closeComparison?.addEventListener('click', () => {
  comparisonPanel.classList.remove('active');
  compareBtn.setAttribute('aria-expanded', 'false');
});

closeClassifier?.addEventListener('click', () => {
  classifierPanel.classList.remove('active');
  classifyBtn.setAttribute('aria-expanded', 'false');
});

// Theme toggle (light/dark)
(() => {
  const btn = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;

  if (!btn) return;

  const stored = localStorage.getItem('theme');
  let dark = stored ? stored === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;

  const applyTheme = () => {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    btn.textContent = dark ? 'Light mode' : 'Dark mode';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  };

  applyTheme();

  btn.addEventListener('click', () => {
    dark = !dark;
    applyTheme();
  });
})();

function renderComparisonTable() {
  if (!comparisonTable) return;
  comparisonTable.innerHTML = `
    <div class="comparison-table">
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Regular</th>
            <th>Context-Free</th>
            <th>Context-Sensitive</th>
            <th>Rec. Enumm.</th>
          </tr>
        </thead>
        <tbody>
          ${comparisonRows.map(r => `
            <tr>
              <td>${r.feature}</td>
              <td>${r.reg}</td>
              <td>${r.cf}</td>
              <td>${r.cs}</td>
              <td>${r.re}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

renderComparisonTable();


// Circle click handlers
circles.forEach(circle => {
  circle.addEventListener('click', () => {
    const type = circle.dataset.type;
    openDetailModal(type);
  });

  // Add hover effect
  circle.addEventListener('mouseenter', () => {
    circle.style.strokeWidth = '2.5';
    circle.style.filter = 'drop-shadow(0 10px 24px rgba(32, 52, 32, 0.12))';
  });

  circle.addEventListener('mouseleave', () => {
    circle.style.strokeWidth = '1.5';
    circle.style.filter = 'none';
  });
});

ringLabelBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.type;
    openDetailModal(type);
  });
});

// Example button handlers
exampleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const example = btn.dataset.example;
    languageInput.value = btn.textContent?.trim() || example || '';
    // Clear previous results
    classifierResults.style.display = 'none';
  });
});

// Classification function
function classifyLanguage(input) {
  const key = normalizeClassifierInput(input);
  const data = languageData[key];
  if (!data) {
    // Simple fallback classification
    const result = simpleClassification(input);
    showClassificationResult(result);
    return;
  }

  showClassificationResult(data);
}

function normalizeClassifierInput(input) {
  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  if (trimmed === 'a^n b^n' || trimmed === 'a^n b^n c^n') return trimmed;
  if (lower === "strings with even number of a's" || lower === 'strings with even number of a’s') return 'even-a';
  if (lower === 'palindromes over {a,b}') return 'palindromes';
  if (lower === 'copy language (ww)' || lower === 'copy language (wv)' || lower.includes('copy language')) return 'copy';
  if (lower === 'turing machine language' || lower.includes('turing machine')) return 'turing';
  if (lower === '(ab)* pattern' || lower.includes('(ab)*')) return 'ab-pattern';
  if (lower === 'balanced parentheses' || lower.includes('balanced parenth')) return 'parentheses';

  return trimmed;
}

function simpleClassification(input) {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes('stack') || lowerInput.includes('nested') || lowerInput.includes('balanced')) {
    return {
      type: 'Type 2 Context-Free Languages',
      reasoning: 'The description suggests nested structures that require stack-based memory.',
      context: 'Context-free languages excel at handling nested patterns and balanced structures.',
      properties: [
        'Machine: Pushdown Automaton (PDA)',
        'Memory: Stack (LIFO)',
        'Grammar: Context-Free Grammar (CFG)'
      ]
    };
  } else if (lowerInput.includes('tape') || lowerInput.includes('unbounded') || lowerInput.includes('turing')) {
    return {
      type: 'Type 0 Recursively Enumerable Languages',
      reasoning: 'The description suggests unlimited computational power and memory.',
      context: 'This represents the most general class of computable languages.',
      properties: [
        'Machine: Turing Machine (TM)',
        'Memory: Unbounded tape — unlimited read/write memory',
        'Grammar: Unrestricted (Phrase-Structure) Grammars'
      ]
    };
  } else if (lowerInput.includes('count') && lowerInput.includes('multiple')) {
    return {
      type: 'Type 1 Context-Sensitive Languages',
      reasoning: 'The need to count multiple dependent sequences requires more than a stack.',
      context: 'Context-sensitive languages can handle complex dependencies between different parts.',
      properties: [
        'Machine: Linear Bounded Automaton (LBA)',
        'Memory: Bounded tape (n)',
        'Grammar: Context-Sensitive Grammar (CSG)'
      ]
    };
  } else {
    return {
      type: 'Type 3 Regular Languages',
      reasoning: 'This pattern can be recognized by a finite automaton without additional memory.',
      context: 'Regular languages are the simplest class and can be expressed as regular expressions.',
      properties: [
        'Machine: DFA / NFA',
        'Memory: None (finite states)',
        'Grammar: Regular Grammar (Type 3)'
      ]
    };
  }
}

function showClassificationResult(data) {
  const typeLabel = data.type.includes('Type 0') ? 'Type 0'
    : data.type.includes('Type 1') ? 'Type 1'
      : data.type.includes('Type 2') ? 'Type 2'
        : data.type.includes('Type 3') ? 'Type 3'
          : '';

  if (resultTypePill) resultTypePill.textContent = typeLabel || 'Type';

  const niceTitle = data.type.replace(/^Type\s+\d+\s+/, '');
  document.getElementById('resultType').textContent = niceTitle;
  document.getElementById('resultReasoning').textContent = data.reasoning;
  document.getElementById('resultContext').textContent = data.context;
  
  const propertiesWrap = document.getElementById('resultProperties');
  propertiesWrap.innerHTML = data.properties.map(prop => `<div class="property-chip">${prop}</div>`).join('');
  
  classifierResults.style.display = 'block';
}

classifyBtnAction?.addEventListener('click', () => {
  const input = languageInput.value.trim();
  if (input) {
    classifyLanguage(input);
  }
});

// View detail button
viewDetailBtn?.addEventListener('click', () => {
  const typePill = resultTypePill?.textContent || '';
  let typeKey = 'reg'; // default
  
  if (typePill.includes('Type 3')) typeKey = 'reg';
  else if (typePill.includes('Type 2')) typeKey = 'cf';
  else if (typePill.includes('Type 1')) typeKey = 'cs';
  else if (typePill.includes('Type 0')) typeKey = 're';
  
  openDetailModal(typeKey);
});

// Show language detail modal
function openDetailModal(type) {
  const data = languageDetails[type];
  if (!data) return;

  let content = `
    <div class="detail-header">
      <h3>${data.title}</h3>
      <span class="type-badge">${data.type}</span>
    </div>
    <div class="detail-sections">
  `;

  data.sections.forEach(section => {
    content += `
      <section class="detail-section">
        <h4>${section.title}</h4>
        ${section.content ? `<p>${section.content}</p>` : ''}
        ${section.points ? `<ul>${section.points.map(point => `<li>${point}</li>`).join('')}</ul>` : ''}
      </section>
    `;
  });

  content += `</div>`;
  
  modalBody.innerHTML = content;
  detailModal.classList.add('active');
}

closeDetail?.addEventListener('click', () => {
  detailModal.classList.remove('active');
});

// Close modal on background click
detailModal?.addEventListener('click', (e) => {
  if (e.target === detailModal) {
    detailModal.classList.remove('active');
  }
});

// (legacy note) Theme toggle now enabled via header button.

/*
// Derivation Tree Animation System
let animationTimer = null;
let currentStep = 0;
let isPaused = false;
let animationSpeed = 1;

// Speed control handlers
speedSlider?.addEventListener('input', (e) => {
  animationSpeed = parseFloat(e.target.value);
  speedDisplay.textContent = animationSpeed + 'x';
});

pauseBtn?.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
  if (!isPaused && animationTimer) {
    resumeAnimation();
  }
});

function startDerivationAnimation(languageType) {
  // Clear previous animation
  if (animationTimer) {
    clearInterval(animationTimer);
  }
  
  // Reset state
  currentStep = 0;
  isPaused = false;
  pauseBtn.textContent = 'Pause';
  
  // Get derivation steps based on language type
  const steps = getDerivationSteps(languageType);
  
  // Clear SVG and step list
  derivationSvg.innerHTML = '';
  stepList.innerHTML = '';
  
  // Create step elements
  steps.forEach((step, index) => {
    const stepElement = document.createElement('div');
    stepElement.className = 'step-item';
    stepElement.innerHTML = `
      <div class="step-number">Step ${index + 1}</div>
      <div class="step-text">${step.description}</div>
    `;
    stepList.appendChild(stepElement);
  });
  
  // Start animation
  animateDerivation(steps);
}

function getDerivationSteps(languageType) {
  const currentInput = languageInput.value.trim();
  
  // Specific derivation trees based on the actual input
  if (currentInput === 'a^n b^n') {
    return [
      { 
        description: 'Start with start symbol S', 
        node: 'S', 
        x: 150, 
        y: 50,
        children: [],
        derivation: 'S'
      },
      { 
        description: 'Apply production rule: S -> aSb (Leftmost Derivation)', 
        node: 'aSb', 
        parent: 'S',
        rule: 'S -> aSb',
        x: 150, 
        y: 120,
        children: ['a', 'S', 'b'],
        derivation: 'aSb'
      },
      { 
        description: 'Apply production rule: S -> aSb again', 
        node: 'aaSbb', 
        parent: 'S',
        rule: 'S -> aSb',
        x: 150, 
        y: 190,
        children: ['a', 'a', 'S', 'b', 'b'],
        derivation: 'aaSbb'
      },
      { 
        description: 'Apply production rule: S -> ab (base case)', 
        node: 'aaabbb', 
        parent: 'S',
        rule: 'S -> ab',
        x: 150, 
        y: 260,
        children: ['a', 'a', 'a', 'b', 'b', 'b'],
        derivation: 'aaabbb'
      },
      { 
        description: 'Parse Tree Complete - Leftmost Derivation', 
        node: 'Parse Tree', 
        parent: null,
        x: 150, 
        y: 330,
        children: [],
        derivation: 'aaabbb'
      }
    ];
  }
  
  if (currentInput === 'palindromes over {a,b}') {
    return [
      { 
        description: 'Start with start symbol S', 
        node: 'S', 
        x: 150, 
        y: 50,
        children: []
      },
      { 
        description: 'Apply production rule: S -> aSa', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aSa',
        x: 150, 
        y: 120,
        children: ['a', 'S', 'a']
      },
      { 
        description: 'Apply production rule: S -> bSb', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> bSb',
        x: 150, 
        y: 190,
        children: ['b', 'S', 'b']
      },
      { 
        description: 'Apply production rule: S -> aSa again', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aSa',
        x: 150, 
        y: 260,
        children: ['a', 'S', 'a']
      },
      { 
        description: 'Apply production rule: S -> a (base case)', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> a',
        x: 150, 
        y: 330,
        children: ['a']
      },
      { 
        description: 'Complete derivation: ababa', 
        node: 'ababa', 
        parent: null,
        x: 150, 
        y: 400,
        children: []
      }
    ];
  }
  
  if (currentInput === 'copy language (ww)') {
    return [
      { 
        description: 'Start with start symbol S', 
        node: 'S', 
        x: 150, 
        y: 50,
        children: []
      },
      { 
        description: 'Apply production rule: S -> aSa', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aSa',
        x: 150, 
        y: 120,
        children: ['a', 'S', 'a']
      },
      { 
        description: 'Apply production rule: S -> bSb', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> bSb',
        x: 150, 
        y: 190,
        children: ['b', 'S', 'b']
      },
      { 
        description: 'Apply production rule: S -> aSa again', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aSa',
        x: 150, 
        y: 260,
        children: ['a', 'S', 'a']
      },
      { 
        description: 'Apply production rule: S -> bSb again', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> bSb',
        x: 150, 
        y: 330,
        children: ['b', 'S', 'b']
      },
      { 
        description: 'Apply production rule: S -> empty (base case)', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> empty',
        x: 150, 
        y: 400,
        children: []
      },
      { 
        description: 'Complete derivation: ababbaba', 
        node: 'ababbaba', 
        parent: null,
        x: 150, 
        y: 470,
        children: []
      }
    ];
  }
  
  if (currentInput === 'strings with even number of a\'s') {
    return [
      { 
        description: 'Start with start symbol S', 
        node: 'S', 
        x: 150, 
        y: 50,
        children: []
      },
      { 
        description: 'Apply production rule: S -> aaS', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aaS',
        x: 150, 
        y: 120,
        children: ['a', 'a', 'S']
      },
      { 
        description: 'Apply production rule: S -> aaS again', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> aaS',
        x: 150, 
        y: 190,
        children: ['a', 'a', 'S']
      },
      { 
        description: 'Apply production rule: S -> empty (base case)', 
        node: 'S', 
        parent: 'S',
        rule: 'S -> empty',
        x: 150, 
        y: 260,
        children: []
      },
      { 
        description: 'Complete derivation: aaaa', 
        node: 'aaaa', 
        parent: null,
        x: 150, 
        y: 330,
        children: []
      }
    ];
  }
  
  // Default generic derivation steps
  const steps = {
    'Type 3 Regular Languages': [
      { description: 'Start with symbol S', node: 'S', x: 150, y: 50, children: [] },
      { description: 'Apply production rule: S -> aS', node: 'aS', parent: 'S', rule: 'S -> aS', x: 100, y: 120, children: ['a', 'S'] },
      { description: 'Apply production rule: S -> b', node: 'b', parent: 'S', rule: 'S -> b', x: 80, y: 190, children: [] },
      { description: 'Complete derivation: ab', node: 'ab', parent: null, x: 150, y: 260, children: [] }
    ],
    'Type 2 Context-Free Languages': [
      { description: 'Start with symbol S', node: 'S', x: 150, y: 50, children: [] },
      { description: 'Apply production rule: S -> aSb', node: 'S', parent: 'S', rule: 'S -> aSb', x: 150, y: 120, children: ['a', 'S', 'b'] },
      { description: 'Apply production rule: S -> ab', node: 'S', parent: 'S', rule: 'S -> ab', x: 150, y: 190, children: ['a', 'b'] },
      { description: 'Complete derivation: aabb', node: 'aabb', parent: null, x: 150, y: 260, children: [] }
    ],
    'Type 1 Context-Sensitive Languages': [
      { description: 'Start with symbol S', node: 'S', x: 150, y: 50, children: [] },
      { description: 'Apply context-sensitive rule: aSb -> aaSbb', node: 'S', parent: 'S', rule: 'aSb -> aaSbb', x: 150, y: 120, children: ['a', 'a', 'S', 'b', 'b'] },
      { description: 'Apply context-sensitive rule: aaSbb -> aaaSbbb', node: 'S', parent: 'S', rule: 'aaSbb -> aaaSbbb', x: 150, y: 190, children: ['a', 'a', 'a', 'S', 'b', 'b', 'b'] },
      { description: 'Complete derivation: aaabbb', node: 'aaabbb', parent: null, x: 150, y: 260, children: [] }
    ],
    'Type 0 Recursively Enumerable Languages': [
      { description: 'Start with symbol S', node: 'S', x: 150, y: 50, children: [] },
      { description: 'Apply unrestricted rule: S -> aSb', node: 'S', parent: 'S', rule: 'S -> aSb', x: 150, y: 120, children: ['a', 'S', 'b'] },
      { description: 'Apply unrestricted rule: S -> SS', node: 'S', parent: 'S', rule: 'S -> SS', x: 150, y: 190, children: ['S', 'S'] },
      { description: 'Apply unrestricted rule: S -> b', node: 'b', parent: 'S', rule: 'S -> b', x: 150, y: 260, children: [] },
      { description: 'Complete derivation: abb', node: 'abb', parent: null, x: 150, y: 330, children: [] }
    ]
  };
  
  return steps[languageType] || steps['Type 3 Regular Languages'];
}

function animateDerivation(steps) {
  if (currentStep >= steps.length) {
    // Animation complete
    return;
  }
  
  if (isPaused) {
    return;
  }
  
  const step = steps[currentStep];
  const stepElements = stepList.querySelectorAll('.step-item');
  
  // Activate current step
  if (stepElements[currentStep]) {
    stepElements[currentStep].classList.add('active');
  }
  
  // Add node to SVG
  addNodeToTree(step, currentStep);
  
  // Move to next step
  currentStep++;
  
  // Schedule next step
  const delay = 2000 / animationSpeed; // 2 seconds base delay
  animationTimer = setTimeout(() => animateDerivation(steps), delay);
}

function addNodeToTree(step, index) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  
  // Create rectangle for parse tree node
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', step.x - 30);
  rect.setAttribute('y', step.y - 15);
  rect.setAttribute('width', 60);
  rect.setAttribute('height', 30);
  rect.setAttribute('class', 'tree-node');
  rect.setAttribute('rx', 5);
  
  // Create text label
  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', step.x);
  text.setAttribute('y', step.y + 5);
  text.setAttribute('class', 'tree-label');
  text.textContent = step.node;
  
  // Add edge from parent node if exists
  if (index > 0) {
    const steps = getDerivationSteps(document.getElementById('resultType').textContent);
    const parentStep = steps[index - 1];
    
    if (parentStep) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', parentStep.x);
      line.setAttribute('y1', parentStep.y + 15);
      line.setAttribute('x2', step.x);
      line.setAttribute('y2', step.y - 15);
      line.setAttribute('class', 'tree-edge');
      g.appendChild(line);
    }
  }
  
  // Add child nodes for parse tree structure
  if (step.children && step.children.length > 0) {
    const childY = step.y + 80;
    const childSpacing = 50;
    const totalWidth = (step.children.length - 1) * childSpacing;
    const startX = step.x - totalWidth / 2;
    
    step.children.forEach((child, childIndex) => {
      const childX = startX + childIndex * childSpacing;
      
      // Create child node
      const childG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      
      const childRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      childRect.setAttribute('x', childX - 20);
      childRect.setAttribute('y', childY - 12);
      childRect.setAttribute('width', 40);
      childRect.setAttribute('height', 24);
      childRect.setAttribute('class', 'tree-node child-node');
      childRect.setAttribute('rx', 3);
      
      const childText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      childText.setAttribute('x', childX);
      childText.setAttribute('y', childY + 4);
      childText.setAttribute('class', 'tree-label child-label');
      childText.textContent = child;
      
      // Edge from parent to child
      const childLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      childLine.setAttribute('x1', step.x);
      childLine.setAttribute('y1', step.y + 15);
      childLine.setAttribute('x2', childX);
      childLine.setAttribute('y2', childY - 12);
      childLine.setAttribute('class', 'tree-edge child-edge');
      
      childG.appendChild(childLine);
      childG.appendChild(childRect);
      childG.appendChild(childText);
      derivationSvg.appendChild(childG);
      
      // Animate child appearance
      setTimeout(() => {
        childRect.classList.add('active');
        childText.classList.add('active');
        childLine.classList.add('active');
      }, 300);
    });
  }
  
  g.appendChild(rect);
  g.appendChild(text);
  derivationSvg.appendChild(g);
  
  // Animate appearance
  setTimeout(() => {
    rect.classList.add('active');
    text.classList.add('active');
    const edge = g.querySelector('.tree-edge');
    if (edge) edge.classList.add('active');
  }, 100);
}

function resumeAnimation() {
  const currentType = document.getElementById('resultType').textContent;
  const steps = getDerivationSteps(currentType);
  animateDerivation(steps);
}
*/

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    comparisonPanel.classList.remove('active');
    classifierPanel.classList.remove('active');
    detailModal.classList.remove('active');
    compareBtn?.setAttribute('aria-expanded', 'false');
    classifyBtn?.setAttribute('aria-expanded', 'false');
  }
});
