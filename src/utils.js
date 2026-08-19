export function buildStatus(passed, total) {
  if (total === 0) return 'No checks run';
  return passed === total ? 'All checks passed' : `${passed}/${total} checks passed`;
}

export function formatVersion(major, minor, patch) {
  return `v${major}.${minor}.${patch}`;
}
