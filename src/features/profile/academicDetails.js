export const examinations = ['JEE Main', 'JEE Advanced', 'NEET UG', 'CUET UG', 'BITSAT', 'MHT CET', 'WBJEE', 'VITEEE', 'SRMJEEE', 'COMEDK UGET', 'IISER IAT', 'NEST', 'NDA', 'CLAT', 'Boards'];
export const boards = ['CBSE', 'ISC (CISCE)', 'NIOS', 'State Board', 'IB', 'Cambridge'];
export const classes = ['Class 11', 'Class 12', 'Dropper'];
export const streams = ['PCM', 'PCB', 'PCMB', 'Commerce', 'Humanities / Arts'];

// Read older free-text profiles without discarding custom values.
export function readAcademicDetails(profile) {
  const target = profile.targetExam || '';
  const year = target.match(/\b(20\d{2})\b/)?.[1] || '';
  const academic = profile.academicClass || '';
  const grade = academic.match(/^Class\s+(?:11|12)\b/i)?.[0] || (academic === 'Dropper' ? 'Dropper' : '');
  return {
    examination: profile.examination ?? target.replace(/\s*\b20\d{2}\b/, '').trim(),
    examYear: profile.examYear ?? year,
    board: profile.board ?? (profile.subTarget || '').replace(/\s+Class\s+\d+.*$/i, '').trim(),
    grade: profile.grade ?? grade,
    stream: profile.stream ?? (grade ? academic.slice(grade.length).trim() : academic),
  };
}

export function withAcademicDetails(profile, details) {
  return {
    ...profile, ...details,
    targetExam: [details.examination, details.examYear].filter(Boolean).join(' '),
    subTarget: [details.board, details.grade === 'Dropper' ? '' : details.grade].filter(Boolean).join(' '),
    academicClass: [details.grade, details.stream].filter(Boolean).join(' '),
    streamTrack: details.stream ? `${details.stream} Track` : '',
  };
}
