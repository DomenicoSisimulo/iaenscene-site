module.exports = {
  apps: [{
    name: 'iaenscene',
    script: 'node_modules/.bin/next',
    args: 'start --port 3002',
    cwd: '/home/csfeir/Documents/iaenscene',
    instances: 2,
    exec_mode: 'cluster',
    watch: false,
    max_memory_restart: '400M',
    env: { NODE_ENV: 'production', PORT: '3002' },
  }],
};
