import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'LEMON Manuals MCP',
      description:
        'LEMON Manuals MCP connects AI assistants to a searchable archive of vehicle repair manuals via the Model Context Protocol.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      // Mintlify's two top tabs (Documentation, Tools Reference) become sidebar groups.
      sidebar: [
        { label: 'Get Started', items: ['index', 'introduction', 'quickstart', 'configuration'] },
        {
          label: 'Core Concepts',
          items: ['concepts/databases', 'concepts/opaque-paths', 'concepts/search-index'],
        },
        {
          label: 'Guides',
          items: [
            'guides/finding-a-vehicle',
            'guides/reading-a-manual',
            'guides/searching-manual-content',
            'guides/working-with-images',
          ],
        },
        {
          label: 'Deployment',
          items: ['deployment/setup', 'deployment/prebuilding-the-index', 'deployment/docker'],
        },
        {
          label: 'Tools Reference',
          items: [
            'tools/overview',
            'tools/list-makes',
            'tools/search-vehicles',
            'tools/get-page',
            'tools/search-manual',
            'tools/get-image',
          ],
        },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/imjustbackup/lemon-manuals-mcp',
        },
      ],
    }),
  ],
});
