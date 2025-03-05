module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: {
        // edge: '17',
        // firefox: '60',
        // chorme: '67',
        // safari: '11.1'
        browsers: 'last 2 versions'
      }
    }]
  ]
}