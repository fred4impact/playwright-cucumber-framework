module.exports = {
  default: {
    require: [
      'step-definitions/**/*.js',
      'supports/**/*.js',
      'fixtures/**/*.js'
    ],
    format: [
      'progress-bar',
      'summary'
    ],
    paths: ['features/**/*.feature'],
    timeout: 20000,
    retry: 2,
    parallel: 2
  }
};