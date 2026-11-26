// Переводить тривалість у секунди.
const ms = require('ms');

function seconds(duration) {
  return ms(duration) / 1000;
}

module.exports = seconds;
