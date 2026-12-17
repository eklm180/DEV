// Lance les 3 bots avec : pm2 start ecosystem.config.js
module.exports = { apps: [
  { name: 'five-bot', cwd: __dirname + '/five-bot', script: 'index.js' },
  { name: 'eklm-protection', cwd: __dirname + '/eklm-protection', script: 'index.js' },
  { name: 'nodes-donnees', cwd: __dirname + '/nodes-donnees', script: 'index.js' },
] };
