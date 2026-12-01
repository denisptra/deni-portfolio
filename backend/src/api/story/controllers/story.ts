import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::story.story', ({ strapi }) => ({
  async like(ctx) {
    const { documentId } = ctx.params;
    if (!documentId) {
      return ctx.badRequest('documentId is required');
    }

    const existing = await strapi.documents('api::story.story').findOne({
      documentId,
      status: 'published',
    });

    if (!existing) {
      return ctx.notFound('Story not found');
    }

    const nextLikes = Number((existing as { likes?: number }).likes || 0) + 1;

    await strapi.documents('api::story.story').update({
      documentId,
      status: 'published',
      data: {
        likes: nextLikes,
      } as Record<string, unknown>,
    });

    ctx.body = {
      data: {
        documentId,
        likes: nextLikes,
      },
    };
  },
}));
