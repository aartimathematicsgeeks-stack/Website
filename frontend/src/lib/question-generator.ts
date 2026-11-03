export interface Question {
  id: string;
  text: string;
  correct_answer: string;
  explanation: string;
  options?: string[];
  topic: string;
  difficulty: number;
}

export const TOPIC_CONFIGS: Record<string, { name: string; class_range: number[] }> = {
  addition: { name: "Addition", class_range: [6, 7, 8] },
  subtraction: { name: "Subtraction", class_range: [6, 7, 8] },
  multiplication: { name: "Multiplication", class_range: [6, 7, 8, 9, 10] },
  division: { name: "Division", class_range: [6, 7, 8, 9] },
  squares: { name: "Squares & Square Roots", class_range: [7, 8, 9, 10] },
  cubes: { name: "Cubes & Cube Roots", class_range: [8, 9, 10] },
  percentages: { name: "Percentages", class_range: [7, 8, 9, 10] },
  fractions: { name: "Fractions", class_range: [6, 7, 8] },
  algebra: { name: "Algebra", class_range: [8, 9, 10, 11, 12] },
  vedic_multiplication: { name: "Vedic Multiplication", class_range: [6, 7, 8, 9, 10, 11, 12] },
  vedic_squares: { name: "Vedic Squaring", class_range: [7, 8, 9, 10, 11, 12] },
  mental_math: { name: "Mental Math", class_range: [6, 7, 8, 9, 10] },
};

function getDifficultyRange(difficulty: number): [number, number] {
  switch (difficulty) {
    case 1: return [2, 20];
    case 2: return [10, 50];
    case 3: return [20, 100];
    case 4: return [50, 500];
    case 5: return [100, 999];
    default: return [2, 20];
  }
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateWrongOptions(correct: number, count = 3): number[] {
  const wrong = new Set<number>();
  let attempts = 0;
  while (wrong.size < count && attempts < 50) {
    attempts++;
    const delta = randInt(1, Math.max(3, Math.floor(Math.abs(correct) * 0.2))) * (Math.random() > 0.5 ? 1 : -1);
    const candidate = correct + delta;
    if (candidate !== correct && candidate >= 0) {
      wrong.add(candidate);
    }
  }
  while (wrong.size < count) {
    wrong.add(correct + wrong.size + 1);
  }
  return Array.from(wrong);
}

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateSingleQuestion(topic: string, difficulty: number): Question {
  const id = `q_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const [min, max] = getDifficultyRange(difficulty);

  let text = "";
  let correctNum = 0;
  let explanation = "";

  switch (topic) {
    case "addition": {
      const a = randInt(min, max);
      const b = randInt(min, max);
      correctNum = a + b;
      text = `What is ${a} + ${b}?`;
      explanation = `${a} + ${b} = ${correctNum}`;
      break;
    }
    case "subtraction": {
      const b = randInt(min, max);
      const a = b + randInt(min, max);
      correctNum = a - b;
      text = `What is ${a} - ${b}?`;
      explanation = `${a} - ${b} = ${correctNum}`;
      break;
    }
    case "multiplication": {
      const a = randInt(Math.max(2, Math.floor(min / 2)), Math.max(5, Math.floor(max / 5)));
      const b = randInt(2, 12);
      correctNum = a * b;
      text = `What is ${a} × ${b}?`;
      explanation = `${a} × ${b} = ${correctNum}`;
      break;
    }
    case "division": {
      const b = randInt(2, 12);
      const res = randInt(2, Math.max(5, Math.floor(max / 4)));
      const a = b * res;
      correctNum = res;
      text = `What is ${a} ÷ ${b}?`;
      explanation = `${a} ÷ ${b} = ${res}`;
      break;
    }
    case "vedic_squares": {
      const tens = randInt(1, 9);
      const num = tens * 10 + 5;
      correctNum = num * num;
      text = `Square ${num} using Vedic Math (ending in 5):`;
      explanation = `Ekadhikena Purvena: ${tens} × (${tens} + 1) = ${tens * (tens + 1)}, attach 25 → ${correctNum}`;
      break;
    }
    case "squares": {
      const num = randInt(2, Math.min(30, max));
      correctNum = num * num;
      text = `What is ${num}²?`;
      explanation = `${num} × ${num} = ${correctNum}`;
      break;
    }
    case "cubes": {
      const num = randInt(2, 15);
      correctNum = num * num * num;
      text = `What is ${num}³?`;
      explanation = `${num} × ${num} × ${num} = ${correctNum}`;
      break;
    }
    case "percentages": {
      const p = [10, 20, 25, 50, 75][randInt(0, 4)];
      const base = randInt(2, 20) * (100 / p);
      correctNum = Math.round((p / 100) * base);
      text = `What is ${p}% of ${base}?`;
      explanation = `(${p} / 100) × ${base} = ${correctNum}`;
      break;
    }
    case "algebra": {
      const x = randInt(1, 15);
      const a = randInt(2, 8);
      const b = randInt(1, 20);
      const rhs = a * x + b;
      correctNum = x;
      text = `Solve for x: ${a}x + ${b} = ${rhs}`;
      explanation = `${a}x = ${rhs - b} ⇒ x = ${x}`;
      break;
    }
    case "vedic_multiplication": {
      const a = randInt(91, 99);
      const b = randInt(91, 99);
      correctNum = a * b;
      const defA = 100 - a;
      const defB = 100 - b;
      text = `Multiply ${a} × ${b} using Nikhilam Sutra (Base 100):`;
      explanation = `Deficiencies: -${defA} and -${defB}. Cross subtract: ${a} - ${defB} = ${a - defB}. Product of diffs: ${defA * defB} → ${correctNum}`;
      break;
    }
    default: {
      // mental_math
      const a = randInt(min, max);
      const b = randInt(2, 15);
      correctNum = a + b;
      text = `Quick calculation: ${a} + ${b} = ?`;
      explanation = `${a} + ${b} = ${correctNum}`;
      break;
    }
  }

  const wrongOptions = generateWrongOptions(correctNum, 3);
  const options = shuffle([correctNum.toString(), ...wrongOptions.map((n) => n.toString())]);

  return {
    id,
    text,
    correct_answer: correctNum.toString(),
    explanation,
    options,
    topic,
    difficulty,
  };
}

export function generateQuestions(
  topic = "mental_math",
  difficulty = 2,
  count = 10,
  includeOptions = true
): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const q = generateSingleQuestion(topic, difficulty);
    if (!includeOptions) {
      delete q.options;
    }
    questions.push(q);
  }
  return questions;
}

