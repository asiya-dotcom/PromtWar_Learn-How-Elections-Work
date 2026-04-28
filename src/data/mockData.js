// mockData.js
import { FileText, Megaphone, CheckSquare, BarChart, Trophy } from 'lucide-react';

export const ELECTION_STEPS = [
  {
    id: 1,
    title: "Voter Registration",
    description: "Eligible citizens register their names on the electoral roll to obtain the right to vote. Without registration, you cannot participate in the election.",
    iconName: "FileText",
  },
  {
    id: 2,
    title: "Campaigning",
    description: "Candidates present their manifestos and try to win the support of voters through rallies, speeches, and advertising.",
    iconName: "Megaphone",
  },
  {
    id: 3,
    title: "Voting Day",
    description: "Voters go to designated polling booths, verify their identity, and cast their vote using an Electronic Voting Machine (EVM) or paper ballot.",
    iconName: "CheckSquare",
  },
  {
    id: 4,
    title: "Vote Counting",
    description: "Once voting concludes, the ballot boxes or EVMs are securely transported, and votes are counted in the presence of election officials.",
    iconName: "BarChart",
  },
  {
    id: 5,
    title: "Results Declaration",
    description: "The candidate with the most votes in a constituency is declared the winner and becomes the representative for that area.",
    iconName: "Trophy",
  }
];

export const CANDIDATES = [
  { id: 'cand-a', name: 'Candidate A', party: 'Progress Party' },
  { id: 'cand-b', name: 'Candidate B', party: 'Visionary League' },
  { id: 'nota', name: 'NOTA', party: 'None of the Above' },
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is the first step in the election process?",
    options: ["Campaigning", "Voting", "Voter Registration", "Result Declaration"],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What does NOTA stand for?",
    options: ["None of the Above", "New Option To Agree", "No Other True Alternative", "Not On The Agenda"],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "Which device is commonly used to cast votes electronically?",
    options: ["ATM", "EVM", "GPS", "CPU"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What is the minimum voting age in most democracies, including India and the US?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Why is the voting process kept secret (Secret Ballot)?",
    options: ["To save paper", "To prevent voter intimidation and bribery", "Because the machines are slow", "To surprise the candidates"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "What is an Election Manifesto?",
    options: ["A list of promises made by a political party", "A voting machine", "The final result document", "The list of registered voters"],
    correctAnswer: 0
  },
  {
    id: 7,
    question: "Who is responsible for conducting free and fair elections in India?",
    options: ["The Prime Minister", "The Supreme Court", "The Election Commission", "The Police"],
    correctAnswer: 2
  },
  {
    id: 8,
    question: "What is a constituency?",
    options: ["A group of politicians", "A specific geographical area represented by an elected official", "A type of voting machine", "A set of election rules"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "If no candidate receives a majority of votes, what sometimes happens?",
    options: ["A runoff election", "The election is cancelled", "The oldest candidate wins", "The President appoints the winner"],
    correctAnswer: 0
  },
  {
    id: 10,
    question: "What document must you typically show at the polling booth to prove your identity?",
    options: ["Your birth certificate", "A utility bill", "Voter ID card or approved photo ID", "Your school ID"],
    correctAnswer: 2
  }
];

export const CHAT_RESPONSES = {
  "how do i vote": "To vote, you must first register and get a Voter ID. On voting day, go to your designated polling booth, show your ID, and press the button next to your chosen candidate on the EVM.",
  "what is nota": "NOTA stands for 'None of the Above'. It allows voters to officially register a vote of rejection for all candidates contesting in an election.",
  "who can vote": "Generally, any citizen who is 18 years of age or older on the qualifying date is eligible to vote, provided they are registered on the electoral roll.",
  "default": "I'm a learning assistant focused on elections! You can ask me things like 'How do I vote?', 'What is NOTA?', or 'Who can vote?'."
};

export const INDIAN_ELECTION_ARTICLES = [
  {
    id: 'constituency',
    title: "What is a Constituency?",
    content: "A constituency is a specific geographical area that is represented by a seat in a legislative body (like the Lok Sabha or State Assembly). India is divided into many such areas based on population. Voters in each constituency elect one representative to voice their local concerns at the national or state level.",
    icon: "Map"
  },
  {
    id: 'art324',
    title: "Article 324: The Election Commission",
    content: "This article establishes the Election Commission of India (ECI) as an independent constitutional authority. It gives the ECI the power of 'superintendence, direction, and control' over the preparation of electoral rolls and the conduct of all elections to Parliament and State Legislatures.",
    icon: "Shield"
  },
  {
    id: 'art325',
    title: "Article 325: One Electoral Roll",
    content: "This article ensures equality. It states that there shall be one general electoral roll for every territorial constituency. It prohibits discrimination on grounds of religion, race, caste, or sex for inclusion in the electoral roll.",
    icon: "Users"
  },
  {
    id: 'art326',
    title: "Article 326: Universal Adult Suffrage",
    content: "This is the backbone of Indian democracy. It guarantees the right to vote to every citizen of India who is not less than 18 years of age, provided they are not disqualified by law on grounds of non-residence, unsoundness of mind, crime, or corrupt practices.",
    icon: "Vote"
  },
  {
    id: 'art327-329',
    title: "Articles 327 & 329: Laws and Courts",
    content: "Article 327 gives Parliament the power to make laws regarding elections. Crucially, Article 329 bars courts from interfering in electoral matters once the election process has started, ensuring elections happen on time without legal delays.",
    icon: "Scale"
  }
];
