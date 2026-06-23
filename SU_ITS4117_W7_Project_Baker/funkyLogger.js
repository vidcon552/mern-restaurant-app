// funkyLogger.js
const chalk = require('chalk');

const funkylog = ({ delay = 80, randomized, = true, color = 'white' } = {}) => {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    return async (s) => {
        for (const c of s) {
            process.stdout.write(chalk[color](c));
            await sleep(randomized ? Math.random() * delay : delay);
        }
        process.stdout.write('\n');
    };
};

module.exports = funkylog;