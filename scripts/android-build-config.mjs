// Configure Capacitor's generated Android project without modifying web lessons.
import fs from 'node:fs';
import path from 'node:path';

const gradlePath = path.join('android', 'app', 'build.gradle');
let gradle = fs.readFileSync(gradlePath, 'utf8');
const runNumber = Number(process.env.GITHUB_RUN_NUMBER || 1);
if (!Number.isSafeInteger(runNumber) || runNumber < 1) {
  throw new Error('GITHUB_RUN_NUMBER must be a positive integer');
}
const code = gradle.replace(/\bversionCode\s+\d+\b/, `versionCode ${runNumber}`);
gradle = code.replace(/\bversionName\s+["'][^"']+["']/, `versionName "0.1.${runNumber}"`);
if (gradle === code || code === fs.readFileSync(gradlePath, 'utf8')) {
  throw new Error('Capacitor Android version fields were not found');
}

const names = [
  'SAGE_TEST_KEYSTORE_BASE64',
  'SAGE_TEST_STORE_PASSWORD',
  'SAGE_TEST_KEY_ALIAS',
  'SAGE_TEST_KEY_PASSWORD',
];
const supplied = names.filter((name) => Boolean(process.env[name]));
if (supplied.length > 0 && supplied.length !== names.length) {
  throw new Error('Set all four SAGE_TEST_* GitHub Actions secrets, or none');
}
if (supplied.length === names.length) {
  const keyPath = path.join('android', 'app', 'sage-test-signing.jks');
  fs.writeFileSync(keyPath, Buffer.from(process.env.SAGE_TEST_KEYSTORE_BASE64, 'base64'), { mode: 0o600 });
  const signing = [
    '    signingConfigs {',
    '        sageTest {',
    "            storeFile file('sage-test-signing.jks')",
    "            storePassword System.getenv('SAGE_TEST_STORE_PASSWORD')",
    "            keyAlias System.getenv('SAGE_TEST_KEY_ALIAS')",
    "            keyPassword System.getenv('SAGE_TEST_KEY_PASSWORD')",
    '        }',
    '    }',
    '    buildTypes {',
    '        debug {',
    '            signingConfig signingConfigs.sageTest',
    '        }',
  ].join('\n');
  if (!/\bbuildTypes\s*\{/.test(gradle)) {
    throw new Error('Cannot locate buildTypes in generated app/build.gradle');
  }
  gradle = gradle.replace(/^\s*buildTypes\s*\{/m, '\n' + signing);
  console.log('Using persistent SAGE test signing key');
} else {
  console.log('Using temporary Android debug signing: future CI builds will NOT update this install in place');
}
fs.writeFileSync(gradlePath, gradle);
console.log(`SAGE Android test version 0.1.${runNumber} (${runNumber})`);
