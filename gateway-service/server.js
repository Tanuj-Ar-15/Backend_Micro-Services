const express = require('express');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
app.use(morgan('dev'));


// Service URLs from environment variables
const services = {
  auth: process.env.AUTH_SERVICE_URL,
  admin: process.env.ADMIN_SERVICE_URL,
  token: process.env.TOKEN_SERVICE_URL,
  docs: process.env.DOCS_SERVICE_URL,
};

const PORT = process.env.PORT || 4015;



Object.entries(services).forEach(([name, url]) => {
  if (!url) {
    console.error(`❌ Missing URL for ${name} service. Set the env variable.`);
    process.exit(1);
  }
});


function onError(err, req, res, target) {
  console.error(`Proxy error: ${err.message}`);
  res.status(502).json({
    error: {
      code: 502,
      message: 'Service unavailable',
      service: 'gateway'
    }
  });
}

// Health check for gateway
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'gateway',
    timestamp: new Date().toISOString(),
    services: Object.keys(services)
  });
});

// Service proxies
app.use('/auth-service/*', createProxyMiddleware({
  target: services.auth,
  changeOrigin: true,
  onError: onError,
}));

app.use('/admin-service/*', createProxyMiddleware({
  target: services.admin,
  changeOrigin: true,
  onError: onError,
}));

app.use('/token-service/*', createProxyMiddleware({
  target: services.token,
  changeOrigin: true,
  onError: onError,
}));


// Redirect root to docs
app.get('/', (req, res) => {
  res.redirect('/v1/docs');
});


app.use('/v1/docs', createProxyMiddleware({
  target: services.docs,
  changeOrigin: true,
  onError: onError,
}));


// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      code: 404,
      message: 'Route not found',
      service: 'gateway'
    }
  });
});

// Start the gateway
app.listen(PORT, () => {
  console.log(`🚀 Vitta Gems Gateway running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/docs/v1/docs`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
});