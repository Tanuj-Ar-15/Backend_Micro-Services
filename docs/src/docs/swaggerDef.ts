import config from '../config/config';

const { version } = require('../../package.json');

const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'Vitta Gems Backend Micro-Services API Documentation',
    version,
    description: 'Comprehensive API documentation for all Vitta Gems microservices',
    license: {
      name: 'MIT',
      url: 'www.opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: `${config.docsUrl}/auth-service/v1`,
      description: 'Authentication Service'
    },
    {
      url: `${config.docsUrl}/admin-service/v1`,
      description: 'Admin Service'
    },
    {
      url: `${config.docsUrl}/token-service/v1`,
      description: 'Token Service'
    },
    {
      url: config.docsUrl,
      description: 'API Gateway'
    }
  ],
};

export default swaggerDef;
