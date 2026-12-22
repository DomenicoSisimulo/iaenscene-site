module.exports = {
  apps: [{
    name: 'iaenscene',
    script: 'npm',
    args: 'run start',
    cwd: '/home/csfeir/Documents/iaenscene',
    instances: 1,
    exec_mode: 'fork',
    watch: false,
    max_memory_restart: '600M',
    autorestart: true,
    env: { NODE_ENV: 'production' },
  }],
};
