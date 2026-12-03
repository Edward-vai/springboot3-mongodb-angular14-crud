const base = require('./karma.conf.js');

module.exports = function (config) {
  base(config);
  config.set({
    browsers: ['ChromeHeadlessCI'],
    customLaunchers: {
      ChromeHeadlessCI: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-gpu']
      }
    },
    reporters: ['progress'],
    singleRun: true,
    autoWatch: false,
    restartOnFileChange: false
  });
};
