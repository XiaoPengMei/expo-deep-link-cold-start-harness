const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const { transformFileSync } = require('@babel/core');

const projectRoot = path.resolve(__dirname, '..');

const nodeCheckFiles = [
  'src/deepLinkColdStartContract.js',
  'src/launchContextProof.js',
  'tests/deepLinkColdStartContract.test.js',
];

const babelCheckFiles = [
  'app/_layout.js',
  'app/index.js',
  'app/orders/[orderId].js',
];

function ensureJsonParses(relativePath) {
  const filePath = path.join(projectRoot, relativePath);
  JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function runNodeCheck(relativePath) {
  const result = spawnSync(process.execPath, ['--check', relativePath], {
    cwd: projectRoot,
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    throw new Error(result.stderr || `node --check failed for ${relativePath}`);
  }
}

function runBabelCheck(relativePath) {
  transformFileSync(path.join(projectRoot, relativePath), {
    configFile: path.join(projectRoot, 'babel.config.js'),
  });
}

function verifyPackageScripts() {
  const packageJsonPath = path.join(projectRoot, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  for (const scriptName of ['lint', 'build', 'test']) {
    const scriptValue = packageJson.scripts?.[scriptName] || '';

    if (scriptValue.includes('placeholder')) {
      throw new Error(`placeholder text remains in package.json script: ${scriptName}`);
    }
  }
}

ensureJsonParses('package.json');
ensureJsonParses('app.json');
verifyPackageScripts();
nodeCheckFiles.forEach(runNodeCheck);
babelCheckFiles.forEach(runBabelCheck);

process.stdout.write('lint ok\n');
