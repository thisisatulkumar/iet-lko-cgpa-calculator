import { SEMESTERS } from "./semesters";
import { BRANCHES } from "./branches";

import type { Semester } from "@/types/semester";
import type { Branch } from "@/types/branch";
import type { Subject } from "@/types/subject";

// Common subjects for Year 1 - Physics group
const COMMON_SUBJECTS_YEAR1_PHYSICS: Subject[] = [
  { name: "Maths", credits: 4 },
  { name: "Physics", credits: 4 },
  { name: "EE", credits: 3 },
  { name: "PPS", credits: 3 },
  { name: "EVS", credits: 3 },
  { name: "IKS", credits: 0 },
  { name: "Physics Lab", credits: 1 },
  { name: "EE Lab", credits: 1 },
  { name: "PPS Lab", credits: 1 },
  { name: "Graphics Lab", credits: 2 },
];

// Common subjects for Year 1 - Chemistry group
const COMMON_SUBJECTS_YEAR1_CHEMISTRY: Subject[] = [
  { name: "Maths", credits: 4 },
  { name: "Chemistry", credits: 4 },
  { name: "ECE", credits: 3 },
  { name: "Mechanical", credits: 3 },
  { name: "Soft Skills", credits: 3 },
  { name: "AI", credits: 0 },
  { name: "Chem Lab", credits: 1 },
  { name: "ECE Lab", credits: 1 },
  { name: "English Lab", credits: 1 },
  { name: "Workshop", credits: 2 },
];

const SUBJECTS_SEMESTER3_REGULAR_AND_SF: Subject[] = [
  { name: "Maths", credits: 4 },
  { name: "UHV", credits: 3 },
  { name: "DSA", credits: 4 },
  { name: "DLCO", credits: 4 },
  { name: "DSTL", credits: 4 },
  { name: "CSS", credits: 0 },
  { name: "Research", credits: 0 },
  { name: "DSA Lab", credits: 1 },
  { name: "DLCO Lab", credits: 1 },
  { name: "Linux Lab", credits: 1 },
  { name: "Mini Proj", credits: 1 },
];

export const CURRICULUM: {
  semester: Semester;
  branch: Branch;
  subjects: Subject[];
}[] = [
  // Semester 1
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.CE.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.CHE.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.CSE_R.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.ECE.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.EE.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[1].value,
    branch: BRANCHES.ME.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },

  // Semester 2
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.CE.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.CHE.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.CSE_R.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: COMMON_SUBJECTS_YEAR1_PHYSICS,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.ECE.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.EE.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },
  {
    semester: SEMESTERS[2].value,
    branch: BRANCHES.ME.value,
    subjects: COMMON_SUBJECTS_YEAR1_CHEMISTRY,
  },

  // Semester 3
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.CE.value,
    subjects: [
      { name: "Maths", credits: 4 },
      { name: "UHV", credits: 3 },
      { name: "Mechanics", credits: 4 },
      { name: "S&G", credits: 4 },
      { name: "Fluids", credits: 4 },
      { name: "Drawing Lab", credits: 1 },
      { name: "S&G Lab", credits: 1 },
      { name: "Fluids Lab", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "CSS", credits: 0 },
    ],
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.CHE.value,
    subjects: [
      { name: "Maths", credits: 4 },
      { name: "UHV", credits: 3 },
      { name: "Material", credits: 4 },
      { name: "Fluids", credits: 4 },
      { name: "Heat Transfer", credits: 3 },
      { name: "Fluids Lab", credits: 1 },
      { name: "Heat Transfer Lab", credits: 1 },
      { name: "Soft Computing Lab", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "CSS", credits: 0 },
    ],
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [
      { name: "Open Elective", credits: 4 },
      { name: "Tech Comm", credits: 3 },
      { name: "DSA", credits: 4 },
      { name: "DLCO", credits: 4 },
      { name: "DSTL", credits: 4 },
      { name: "DSA Lab", credits: 1 },
      { name: "DLCO Lab", credits: 1 },
      { name: "Linux Lab", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "Python", credits: 0 },
    ],
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.CSE_R.value,
    subjects: SUBJECTS_SEMESTER3_REGULAR_AND_SF,
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: SUBJECTS_SEMESTER3_REGULAR_AND_SF,
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.ECE.value,
    subjects: [
      { name: "Open Elective", credits: 4 },
      { name: "Tech Comm", credits: 3 },
      { name: "EDC", credits: 4 },
      { name: "DLD", credits: 4 },
      { name: "EMFT", credits: 4 },
      { name: "EDC Lab", credits: 1 },
      { name: "DLD Lab", credits: 1 },
      { name: "Circuit Lab", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "Python", credits: 0 },
    ],
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.EE.value,
    subjects: [
      { name: "Open Elective", credits: 4 },
      { name: "Tech Comm", credits: 3 },
      { name: "EMFT", credits: 4 },
      { name: "EMI", credits: 4 },
      { name: "Signals", credits: 4 },
      { name: "Signals Lab", credits: 1 },
      { name: "EMI Lab", credits: 1 },
      { name: "Workshop", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "Python", credits: 0 },
    ],
  },
  {
    semester: SEMESTERS[3].value,
    branch: BRANCHES.ME.value,
    subjects: [
      { name: "Open Elective", credits: 4 },
      { name: "Tech Comm", credits: 3 },
      { name: "Thermo", credits: 4 },
      { name: "Fluids", credits: 4 },
      { name: "Material", credits: 4 },
      { name: "Fluids Lab", credits: 1 },
      { name: "Material Lab", credits: 1 },
      { name: "Drawing Lab", credits: 1 },
      { name: "Mini Proj", credits: 1 },
      { name: "Python", credits: 0 },
    ],
  },

  // Semester 4
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.CE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.CHE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.CSE_R.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.ECE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.EE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[4].value,
    branch: BRANCHES.ME.value,
    subjects: [],
  },

  // Semester 5
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.CE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.CHE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.CSE_R.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.ECE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.EE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[5].value,
    branch: BRANCHES.ME.value,
    subjects: [],
  },

  // Semester 6
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.CE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.CHE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.CSE_R.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.ECE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.EE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[6].value,
    branch: BRANCHES.ME.value,
    subjects: [],
  },

  // Semester 7
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.CE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.CHE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.CSE_R.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.ECE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.EE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[7].value,
    branch: BRANCHES.ME.value,
    subjects: [],
  },

  // Semester 8
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.CE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.CHE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.CSE_AI.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.CSE_R.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.CSE_SF.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.ECE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.EE.value,
    subjects: [],
  },
  {
    semester: SEMESTERS[8].value,
    branch: BRANCHES.ME.value,
    subjects: [],
  },
];
