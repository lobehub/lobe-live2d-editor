import { Button, Checkbox, Flexbox, Input, Modal, Text, TextArea } from '@lobehub/ui';
import { PackageOpen, Store } from 'lucide-react';
import { useEffect, useState } from 'react';

import { nextVersion, VERSION_RE } from '../../../core/storeVersion.ts';
import { hasStore, listMyStore, publishToStore, StorePublishError, type StoreSubmission } from '../../../platform/index.ts';
import { t } from '../../i18n.ts';
import { slugId, usePack } from '../../packDraft.ts';
import { useSnapshot, useStudio } from '../../store.tsx';
import { PanelBlock } from '../PanelBlock.tsx';

/** the name and id the pack is exported under (set in the 角色 tab; the model's name and an id made from it until then) */
export const packIdentity = (p: { id: string; profile: { name: string } }, modelName: string): { id: string; name: string } => {
  const name = p.profile.name.trim() || modelName;
  return { id: p.id || slugId(name), name };
};

/** the button that submits the pack to the LobePet store, and what happened to the versions already submitted */
function StorePublish({ build, id, name, author, description }: { author: string; build: () => Promise<Uint8Array | null>; description: string; id: string; name: string }) {
  const [open, setOpen] = useState(false);
  const [mine, setMine] = useState<StoreSubmission | undefined>();
  const [version, setVersion] = useState('1.0.0');
  const [about, setAbout] = useState(description);
  const [license, setLicense] = useState('');
  const [changelog, setChangelog] = useState('');
  const [busy, setBusy] = useState('');
  const [result, setResult] = useState<{ errors: string[]; ok: boolean; text?: string } | null>(null);
  const refresh = () => listMyStore().then((all) => { const one = all.find((x) => x.id === id); setMine(one); setVersion(nextVersion(one)); }).catch(() => undefined);
  useEffect(() => { void refresh(); }, [id]);
  const bad = !VERSION_RE.test(version);
  const submit = async () => {
    setResult(null);
    try {
      setBusy(t('pack.publish.building'));
      const z = await build();
      if (!z) return;
      const out = await publishToStore({ author, changelog, description: about.trim().slice(0, 400), id, license: license.trim(), name, version, zip: new Blob([z as BlobPart], { type: 'application/zip' }) }, { onStatus: (x) => setBusy(x) });
      setResult(out.version ? { errors: [], ok: true } : { errors: out.errors, ok: false });
      void refresh();
    } catch (e) {
      const code = e instanceof StorePublishError ? e.code : 'unavailable';
      setResult({ errors: [], ok: false, text: e instanceof StorePublishError && code === 'invalid' ? e.message : t(`pack.publish.${code}`) });
    } finally {
      setBusy('');
    }
  };
  return (
    <>
      <Button block data-testid="publish-pack" icon={Store} onClick={() => { setResult(null); setOpen(true); }}>{t('pack.publish')}</Button>
      <Modal footer={null} onCancel={() => setOpen(false)} open={open} title={t('pack.publish.title')} width={480}>
        <Flexbox gap={10}>
          <Text fontSize={12} type={'secondary'}>{t('pack.publishHint')}</Text>
          <Flexbox gap={4}>
            <Text fontSize={12} weight={600}>{t('pack.publish.version')}</Text>
            <Input data-testid="publish-version" onChange={(e) => setVersion(e.target.value.trim())} value={version} />
            {bad && <Text fontSize={12} type={'danger'}>{t('pack.publish.versionBad')}</Text>}
          </Flexbox>
          <Flexbox gap={4}>
            <Text fontSize={12} weight={600}>{t('pack.publish.description')}</Text>
            <TextArea autoSize={{ maxRows: 4, minRows: 2 }} maxLength={400} onChange={(e) => setAbout(e.target.value)} value={about} />
          </Flexbox>
          <Flexbox gap={4}>
            <Text fontSize={12} weight={600}>{t('pack.publish.license')}</Text>
            <Input data-testid="publish-license" onChange={(e) => setLicense(e.target.value)} placeholder={t('pack.publish.licenseHint')} value={license} />
          </Flexbox>
          <Flexbox gap={4}>
            <Text fontSize={12} weight={600}>{t('pack.publish.changelog')}</Text>
            <TextArea autoSize={{ maxRows: 4, minRows: 2 }} maxLength={2000} onChange={(e) => setChangelog(e.target.value)} value={changelog} />
          </Flexbox>
          {result?.ok && <Text data-testid="publish-ok" fontSize={12}>{t('pack.publish.accepted')}</Text>}
          {result && !result.ok && (
            <Flexbox data-testid="publish-error" gap={2}>
              <Text fontSize={12} type={'danger'}>{result.text ?? t('pack.publish.refused')}</Text>
              {result.errors.map((x) => <Text fontSize={12} key={x} type={'secondary'}>{x}</Text>)}
            </Flexbox>
          )}
          {!!mine?.versions.length && (
            <Flexbox gap={2}>
              <Text fontSize={12} weight={600}>{t('pack.publish.mine')}</Text>
              {mine.versions.map((v) => <Text fontSize={12} key={v.version} type={'secondary'}>{`${v.version} · ${t(`pack.publish.state.${v.reviewStatus}`)}${v.reviewNotes ? ` · ${v.reviewNotes}` : ''}`}</Text>)}
            </Flexbox>
          )}
          <Flexbox gap={8} horizontal justify={'flex-end'}>
            <Button onClick={() => setOpen(false)}>{t('pack.publish.cancel')}</Button>
            <Button data-testid="publish-submit" disabled={bad || !license.trim() || !!busy || !about.trim()} loading={!!busy} onClick={() => void submit()} type={'primary'}>{busy || t('pack.publish.submit')}</Button>
          </Flexbox>
        </Flexbox>
      </Modal>
    </>
  );
}

/** the button that downloads the LobePet character pack */
export function PackExport() {
  const studio = useStudio();
  const s = useSnapshot();
  const p = usePack(studio.pack);
  const m = s.model;
  const [off, setOff] = useState<ReadonlySet<string>>(new Set());
  const looks = s.looks;
  const picked = looks.map((l) => l.id).filter((id) => !off.has(id));
  const who = packIdentity(p, studio.characterName());
  return (
    <PanelBlock gap={8} padding={12}>
      <Text fontSize={12} type={'secondary'} weight={600}>{t('pack.exportTitle')}</Text>
      <Text fontSize={12} type={'secondary'}>{t('pack.exportHint')}</Text>
      {looks.length > 1 && (
        <Flexbox gap={4}>
          <Text fontSize={12} type={'secondary'}>{t('pack.looksHint')}</Text>
          {looks.map((l) => (
            <Checkbox checked={!off.has(l.id)} data-testid="export-look" key={l.id} onChange={(on) => setOff((o) => { const n = new Set(o); if (on) n.delete(l.id); else n.add(l.id); return n; })}>{l.name}</Checkbox>
          ))}
        </Flexbox>
      )}
      {hasStore() && (
        <StorePublish author={p.profile.author.trim()} build={() => studio.buildPackZip({ ...who, ...(p.profile.author.trim() ? { author: p.profile.author.trim() } : {}) }, looks.length > 1 ? picked : undefined)} description={p.profile.description} id={who.id} name={who.name} />
      )}
      <Button block data-testid="export-pack" disabled={!m || (looks.length > 1 && picked.length === 0)} icon={PackageOpen} onClick={() => void studio.exportPack({ ...who, ...(p.profile.author.trim() ? { author: p.profile.author.trim() } : {}) }, looks.length > 1 ? picked : undefined)} variant={'primary'}>{t('pack.export')}</Button>
    </PanelBlock>
  );
}
