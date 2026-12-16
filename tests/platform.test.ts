import { execSync } from 'node:child_process';
import { afterEach, describe, expect, it } from 'vitest';
import { nextVersion } from '../src/core/storeVersion.ts';
import { getPlatform, hasStore, listMyStore, listProjects, publishToStore, setPlatform, signInUrl } from '../src/platform/index.ts';
import { createLocalPlatform } from '../src/platform/local.ts';

const base = createLocalPlatform();

describe('platform seam', () => {
  afterEach(() => setPlatform(base));

  it('serves the editor from whichever platform is set', async () => {
    setPlatform({
      ...base,
      account: { ...base.account, signInUrl: () => 'https://example.test/in' },
      projects: { ...base.projects, listProjects: async () => [] },
    });
    expect(signInUrl('https://x.test')).toBe('https://example.test/in');
    expect(await listProjects()).toEqual([]);
    expect(getPlatform().account.signInUrl('')).toBe('https://example.test/in');
  });

  it('keeps the editor free of any LobeHub implementation or server code', () => {
    const hits = execSync(`git grep -n -E "/api/(projects|gallery|session|workshop|image|upload)|trpc\\(|@vercel/blob|@neondatabase" -- src || true`, { encoding: 'utf8' }).trim();
    expect(hits).toBe('');
  });

  it('hides the store entry unless the platform can submit to it', async () => {
    expect(hasStore()).toBe(false);
    const calls: string[] = [];
    setPlatform({
      ...base,
      store: {
        listMine: async () => [{ id: 'a', name: 'A', versions: [] }],
        publish: async (input) => { calls.push(`${input.id}@${input.version}`); return { errors: [], version: { reviewStatus: 'pending', version: input.version } }; },
      },
    });
    expect(hasStore()).toBe(true);
    const out = await publishToStore({ author: '', changelog: '', description: 'd', id: 'a', license: 'l', name: 'A', version: '1.0.0', zip: new Blob([]) });
    expect(out.version?.reviewStatus).toBe('pending');
    expect(calls).toEqual(['a@1.0.0']);
    expect((await listMyStore())[0].id).toBe('a');
  });

  it('suggests the next version after the highest submitted one', () => {
    expect(nextVersion(undefined)).toBe('1.0.0');
    expect(nextVersion({ versions: [{ version: '1.0.0' }, { version: '1.2.9' }, { version: '1.2.10' }, { version: 'junk' }] })).toBe('1.2.11');
  });
});
