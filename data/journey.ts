export type JourneyEntry = {
  id: string; year: string; period: string; organization: string;
  title: string; category: string; description: string; outcome: string; current?: boolean;
};

export const journey: JourneyEntry[] = [
  {id:'atirao',outcome:'Contributed to agency websites, analytics reporting, timesheets, and leave management.',year:'2026',period:'May 2026 — Present',organization:'Atirao',title:'Full-stack Web Developer',category:'Professional experience',current:true,description:'Full-stack web developer since December 2026, following an internship from May to November 2026. My work includes agency websites, analytics reporting, and timesheet and leave management features within the team-built ATworkflow platform.'},
  {id:'simplon',outcome:'Built practical frontend projects with React, Next.js, and AI workflows.',year:'2025',period:'October 2025 — March 2026',organization:'Simplon Maghreb',title:'AI-Augmented Frontend Development',category:'Bootcamp',description:'Intensive, hands-on training in React and Next.js, prompt engineering, and practical AI-assisted web projects.'},
  {id:'l2mi',outcome:'Developed precision, structured record keeping, and measurement-data analysis.',year:'2022',period:'November 2022 — August 2025',organization:'L2MI',title:'Industrial Metrology',category:'Professional experience',description:'Maintained technical records, analyzed measurement data, and contributed to data-entry and automation improvements. A foundation in precision, structure, and working with data.'},
  {id:'university',outcome:'Built a foundation in applied computer science and databases.',year:'2019',period:'2019 — 2022',organization:'Hassan II University',title:'Mathematical Sciences & Applied Computer Science',category:'Bachelor’s degree',description:'Faculty of Sciences Ben M’Sik, database track. A grounding in mathematics, applied computer science, and databases.'},
  {id:'baccalaureate',outcome:'Developed mathematical reasoning and structured problem solving.',year:'2018',period:'2018 — 2019',organization:'Mathematical Sciences',title:'Baccalaureate — Category A',category:'Education',description:'The mathematics foundation that came before my university studies and work in technology.'}
];
