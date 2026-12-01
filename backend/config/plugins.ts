export default () => ({
  seo: {
    enabled: true,
  },
  'strapi-5-sitemap-plugin': {
    enabled: true,
    config: {
      cron: '0 0 0 * * *',
      limit: 45000,
      xsl: true,
      autoGenerate: false,
      caching: true,
      allowedFields: ['id', 'slug', 'updatedAt'],
      excludedTypes: ['audit-log', 'story-revision', 'contact-message'],
    },
  },
});
