import {test} from 'node:test';
import assert from 'node:assert/strict';
import {privacyController, privacyNotices, getPrivacyNotice} from '../../content/privacy';
import {PRIVACY_VERSION} from '../../lib/privacy/consent';

test('both public policies contain the confirmed controller, contact channel and matching complete sections without placeholders',()=>{
  assert.equal(privacyController.legalName,'66.086.348 MATHEUS PEREIRA DA SILVA');
  assert.equal(privacyController.registration,'66.086.348/0001-51');
  assert.equal(privacyController.email,'fluxocompany0@gmail.com');
  assert.deepEqual(privacyNotices.en.sections.map(s=>s.id),privacyNotices['pt-BR'].sections.map(s=>s.id));
  for(const locale of ['pt-BR','en'] as const){
    const notice=getPrivacyNotice(locale);assert.equal(notice.sections.length,12);
    const text=notice.sections.map(s=>s.text).join(' ');
    for(const value of Object.values(privacyController))assert.ok(text.includes(value));
    for(const provider of ['Vercel','Resend','Gmail','WhatsApp','Instagram','Google Analytics 4'])assert.ok(text.includes(provider));
    assert.doesNotMatch(JSON.stringify(notice),/\[PENDENTE|\[PENDING|proposed|draft|proposta para revisão/);
  }
});
test('contact retention and cookie validity remain separate, with no promise of implemented automatic message deletion',()=>{
  for(const locale of ['pt-BR','en'] as const){
    const sections=getPrivacyNotice(locale).sections;
    const retention=sections.find(s=>s.id==='retention')!.text;
    const cookies=sections.find(s=>s.id==='analytics')!.text;
    assert.match(retention,/180/);assert.match(cookies,/180/);
    assert.match(retention,locale==='en'?/180 days from receipt/:/180 dias, contados a partir do recebimento/);
    assert.match(retention,locale==='en'?/no implemented routine that automatically deletes messages in Resend or Gmail/:/Não existe uma rotina implementada de exclusão automática de mensagens no Resend ou no Gmail/);
    assert.match(cookies,locale==='en'?/Google Analytics 4 remains disabled/:/Google Analytics 4 permanece desativado/);
    assert.match(cookies,locale==='en'?/Browsing does not renew/:/A navegação não renova/);
  }
});
test('material policy completion invalidates the earlier preference version without changing its duration',()=>{
  assert.equal(PRIVACY_VERSION,3);
  // Actual cookie lifetime, legacy migration and revocation are covered by privacy.test.ts.
});
