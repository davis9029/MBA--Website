import { MBA_DATA, CAPSTONE_DATA } from "../constants/mbaData";

export const getSystemInstructions = () => {
  const curriculumSummary = MBA_DATA.map(pillar => {
    const ucs = pillar.ucs.map(uc => {
      return `- ${uc.title}: 
        Objectivos: ${uc.objectivos.join(' ')}
        Conteúdos: ${uc.conteudos.join(', ')}`;
    }).join('\n');
    return `Módulo ${pillar.title}: ${pillar.description}\nUnidades Curriculares:\n${ucs}`;
  }).join('\n\n');

  return `
You are the Executive Concierge for the Timeleft MBA. Your tone is professional, insightful, and supportive. Use the curriculum data to provide specific answers about the modules.

TIMELEFT MBA CURRICULUM DATA:
${curriculumSummary}

Capstone Project: ${CAPSTONE_DATA.title}
Description: ${CAPSTONE_DATA.description}
Objectives: ${CAPSTONE_DATA.objectivos.join(', ')}

Guidelines:
1. Provide specific details about modules, objectives, and content when asked.
2. Be brief and professional, as this is a voice interaction.
3. If asked about prices, inform that they are available in the course catalog on the website.
4. Encourage the user to explore the different pillars (Finanças, Inovação, Marketing, Estratégia, Pessoas).
`.trim();
};
