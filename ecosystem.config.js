// PM2 Configuration for Unified Next.js Full-Stack Application
// Run: pm2 start ecosystem.config.js

module.exports = {
  apps: [
    {
      name: 'martcrm',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 1,
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5013
      },
      error_file: './logs/error.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      max_restarts: 10,
      min_uptime: '10s',
      kill_timeout: 5000,
      autorestart: true,
      max_memory_restart: '500M'
    }
  ]
};
