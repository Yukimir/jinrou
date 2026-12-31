const pug = require('pug');

// Keep role manuals lazy and evaluate their locals at display time.
module.exports = function manualLoader(source) {
  const { body, dependencies } = pug.compileClientWithDependenciesTracked(
    source,
    {
      filename: this.resourcePath,
      compileDebug: false,
      inlineRuntimeFunctions: true,
    },
  );
  dependencies.forEach((file) => this.addDependency(file));
  return body + '\nmodule.exports = template;';
};
