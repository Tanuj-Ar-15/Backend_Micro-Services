import { spawn, ChildProcess } from 'child_process';
import { existsSync } from 'fs';

const services = [
  { name: 'Auth Service', dir: 'auth-service', port: 4011 },
  { name: 'Admin Service', dir: 'admin-service', port: 4012 },
  { name: 'Swagger Docs Service', dir: 'docs', port: 4014 },
  { name: 'Gateway Service', dir: 'gateway-service', port: 4015 }
];

const processes: ChildProcess[] = [];

function startService(service: typeof services[0]) {
  if (!existsSync(service.dir)) {
    console.error(`❌ ${service.dir} directory not found`);
    return;
  }

  console.log(`🚀 Starting ${service.name} on port ${service.port}...`);
  
  const process = spawn('npm', ['run', 'dev'], {
    cwd: service.dir,
    stdio: 'inherit'
  });

  process.on('error', (err) => {
    console.error(`❌ Failed to start ${service.name}:`, err.message);
  });

  processes.push(process);
}

// Start all services
console.log('🎯 Starting Vitta Gems Backend Services...\n');
services.forEach(startService);

// Handle cleanup on exit
process.on('SIGINT', () => {
  console.log('\n🛑 Stopping all services...');
  processes.forEach(p => p.kill());
  process.exit(0);
});