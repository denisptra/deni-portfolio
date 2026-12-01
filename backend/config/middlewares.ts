import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => {
  const defaultOrigins =
    env('NODE_ENV') === 'production'
      ? ['https://denisptra.my.id', 'https://www.denisptra.my.id', 'https://cms.denisptra.my.id']
      : ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:1337'];

  const corsOrigins = env.array('CORS_ORIGINS', defaultOrigins);

  return [
    'strapi::logger',
    'strapi::errors',
    'strapi::security',
    {
      name: 'strapi::cors',
      config: {
        origin: corsOrigins,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
        headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
        keepHeaderOnError: true,
      },
    },
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};

export default config;
