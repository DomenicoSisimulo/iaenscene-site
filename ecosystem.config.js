module.exports = {
  apps: [{
    name: 'tedximtparis',
    script: 'node_modules/.bin/next',
    args: 'start -p 3001',
    cwd: '/home/csfeir/Documents/TEDX/TEDXXEULIST',
    env: {
      NODE_ENV: 'production',
      PORT: 3001,
    },
    instances: 4,
    exec_mode: 'cluster',
    autorestart: true,
    watch: false,
    max_memory_restart: '400M',
    node_args: '--max-old-space-size=400',
    wait_ready: true,
    listen_timeout: 15000,
    kill_timeout: 5000,
    error_file: '/var/log/tedximtparis/error.log',
    out_file: '/var/log/tedximtparis/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
  }],
};
