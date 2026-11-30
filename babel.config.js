// Tells Jest how to handle imports and exports for Javascript
module.exports = {
    presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }]
    ]
};
