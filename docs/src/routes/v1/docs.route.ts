import express from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import swaggerDefinition from '../../docs/swaggerDef';

const router = express.Router();

const specs = swaggerJsdoc({
  definition: swaggerDefinition,
  apis: [
    'src/docs/components.yml',
    'src/docs/auth-service.yml',
    'src/docs/admin-service.yml',
    'src/docs/stable-token-service.yml',
  ],
});

router.use('/', swaggerUi.serve);
router.get('/', swaggerUi.setup(specs, {
  explorer: true,
  customCss: '',
  customSiteTitle: 'Vitta Gems API Documentation',
  swaggerOptions: {
    docExpansion: 'none',
    filter: true,
    showRequestHeaders: false,
    tryItOutEnabled: true
  }
}));

export default router;