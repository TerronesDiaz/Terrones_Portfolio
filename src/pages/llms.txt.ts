import type { APIRoute } from 'astro';
import { portfolioContent } from '../data/portfolio';

/** The profile as plain Markdown, built from the same data as the site. */
export const GET: APIRoute = ({ site }) => {
  const c = portfolioContent.en;
  const url = (path: string) => new URL(path, site).href;
  const facts = (list?: { label: string; value: string }[]) => (list ?? []).map((fact) => `- ${fact.label}: ${fact.value}`);

  const lines = [
    '# Francisco Javier Terrones Díaz',
    '',
    `> ${c.hero.role}. ${c.hero.description}`,
    '',
    `Technologies: ${c.about.skills.join(', ')}. ${c.hero.status}.`,
    '',
    '## Experience',
    ...c.experiences.flatMap((job) => [
      '',
      `### ${job.role}, ${job.company}`,
      '',
      `${job.period}. ${job.location}.`,
      '',
      ...job.bullets.map((bullet) => `- ${bullet}`),
      ...facts(job.facts),
    ]),
    '',
    '## Projects',
    ...c.projects.flatMap((project) => [
      '',
      `### ${project.title}`,
      '',
      [project.problem, project.description, project.role].filter(Boolean).join(' '),
      '',
      ...facts(project.facts),
      `- Built with: ${project.tags.join(', ')}`,
      ...(project.href ? [`- Link: ${project.href}`] : []),
    ]),
    '',
    '## Education',
    '',
    ...c.about.education.map((item) => `- ${item.degree}, ${item.school} (${item.period})`),
    '',
    '## Contact and links',
    '',
    `- Email: ${c.shared.email}`,
    `- [LinkedIn](${c.shared.linkedin})`,
    `- [GitHub](${c.shared.github})`,
    `- [Résumé in English (PDF)](${url(c.cvPath)})`,
    `- [Résumé in Spanish (PDF)](${url(portfolioContent.es.cvPath)})`,
    `- [Website in English](${url('/en/')})`,
    `- [Website in Spanish](${url('/')})`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
