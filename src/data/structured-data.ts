import type { PortfolioContent } from './portfolio';

/** schema.org description of the page, for search engines and AI assistants. */
export function structuredData(content: PortfolioContent, site: URL) {
  const url = (path: string) => new URL(path, site).href;
  const person = { '@id': url('/#person') };
  const [job] = content.experiences;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': url(content.path),
        url: url(content.path),
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: content.locale === 'es' ? 'es-MX' : 'en',
        mainEntity: person,
      },
      {
        '@type': 'Person',
        ...person,
        name: 'Francisco Javier Terrones Díaz',
        alternateName: 'Francisco Terrones',
        url: url('/'),
        image: url('/media/img/Francisco_Terrones_Park.webp'),
        jobTitle: job.role,
        description: content.hero.description,
        email: `mailto:${content.shared.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Colima', addressCountry: 'MX' },
        worksFor: { '@type': 'Organization', name: job.company },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Colima' },
        knowsAbout: content.about.skills,
        sameAs: [content.shared.linkedin, content.shared.github],
      },
      {
        '@type': 'ItemList',
        name: content.projectsSection.title,
        itemListElement: content.projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            description: project.description,
            image: url(project.image),
            keywords: project.tags.join(', '),
            ...(project.href && { url: project.href }),
            // A role is given only for team projects.
            [project.role ? 'contributor' : 'creator']: person,
          },
        })),
      },
    ],
  };
}
