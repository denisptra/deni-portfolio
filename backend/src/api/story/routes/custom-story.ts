export default {
  routes: [
    {
      method: 'POST',
      path: '/stories/:documentId/like',
      handler: 'story.like',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
