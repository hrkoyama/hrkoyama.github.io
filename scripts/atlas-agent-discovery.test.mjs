import test from 'node:test';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

test('bounded agent discovery preserves pinned inputs, acceptance and scope', () => {
  execFileSync('python3', ['-B', '-m', 'unittest', 'discover', '-s', 'scripts', '-p', 'test_atlas_agent_discovery.py'], {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    env: {...process.env, PYTHONDONTWRITEBYTECODE: '1'},
    encoding: 'utf8', stdio: 'pipe', maxBuffer: 128 * 1024,
  });
});
