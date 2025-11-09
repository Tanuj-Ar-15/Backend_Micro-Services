module.exports = {
  apps: [
    {
      name: 'auth-service',
      cwd: './auth-service',
      script: 'dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 4011
      }
    },
    {
      name: 'token-service',
      cwd: './token-service',
      script: 'dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 4012
      }
    },
    {
      name: 'admin-service',
      cwd: './admin-service',
      script: 'dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 4013
      }
    },
    {
      name: 'docs-service',
      cwd: './docs',
      script: 'dist/index.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 4014
      }
    },
    {
      name: 'gateway-service',
      cwd: './gateway-service',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'development',
        PORT: 4015
      }
    }
  ]
};