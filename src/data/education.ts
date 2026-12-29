export type EducationRecord = {
  institution: string
  degree: string
  currentLevel: string
  timeline: string
  professionalDirection: string
}

export type HonorStat = {
  value: string
  label: string
}

export type AcademicRecognition = {
  title: string
  period: string
  headline: string
  summary: string
  stats: readonly HonorStat[]
}

export const education: EducationRecord = {
  institution: 'National University – Clark',
  degree: 'Bachelor of Science in Information Technology (BSIT)',
  currentLevel: '4th Year / Graduating Student',
  timeline: 'Aug 2023 – Expected Jun 2027',
  professionalDirection: 'Network Engineering / Network Administration',
}

export const academicRecognition: AcademicRecognition = {
  title: 'Academic Recognition',
  period: 'AY 2023–2026',
  headline: "7× Dean's List Awardee",
  summary:
    'Recognized across academic years 2023–2026 for consistent academic standing in the BSIT program.',
  stats: [
    { value: '7×', label: "Dean's Lister" },
    { value: '4×', label: 'First Honors' },
    { value: '3×', label: 'Second Honors' },
  ],
}
