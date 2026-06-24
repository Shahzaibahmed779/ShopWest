import { spawn } from 'node:child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const workspaces = ['client', 'server'];

const processes = workspaces.map((workspace) =>
  spawn(npmCommand, ['run', 'dev', '--workspace', workspace], {
    stdio: 'inherit',
    shell: false,
  }),
);

function stopChildren(signal) {
  processes.forEach((child) => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

process.on('SIGINT', () => stopChildren('SIGINT'));
process.on('SIGTERM', () => stopChildren('SIGTERM'));

processes.forEach((child) => {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      stopChildren('SIGTERM');
      process.exitCode = code;
    }
  });
});
