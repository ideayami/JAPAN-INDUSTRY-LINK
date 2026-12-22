import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('確認状況と未掲載表示がある', () => {
  assert.match(main, /企業自己申告/);
  assert.match(main, /未掲載/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /meti\.go\.jp/);
  assert.match(main, /info\.gbiz\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('実データ件数が一致する', () => {
  const stats = JSON.parse(readFileSync(new URL('../public/data/statistics.json', import.meta.url), 'utf8'));
  let rows = 0;
  for (const part of stats.parts) rows += JSON.parse(readFileSync(new URL(`../public/data/${part}`, import.meta.url), 'utf8')).rows.length;
  assert.equal(rows, stats.total);
  assert.ok(stats.indicators.length >= 25);
  const fac = JSON.parse(readFileSync(new URL('../public/data/facilities.json', import.meta.url), 'utf8'));
  assert.ok(fac.items.length >= 200);
});
test('工場検索に公開データと地図リンクがある', () => {
  assert.match(main, /data\/facilities\.json/);
  assert.match(main, /openstreetmap\.org/);
  assert.match(main, /前回調査との比較/);
  assert.match(main, /CSVで保存/);
  assert.match(main, /並び順：名称順/);
  assert.match(main, /単純集計/);
});
test('検索連携と登録管理がある', () => {
  assert.match(main, /AND検索/);
  assert.match(main, /公式サイト掲載ありのみ/);
  assert.match(main, /検索結果をCSVで保存/);
  assert.match(main, /この技術で工場を探す/);
  assert.match(main, /この地域の工場を探す/);
  assert.match(main, /registeredAt/);
  assert.match(main, /このブラウザの登録工場/);
});
test('トップ概況・登録編集・募集検索がある', () => {
  assert.match(main, /実データの概況/);
  assert.match(main, /公式サイト掲載あり/);
  assert.match(main, /編集をやめる/);
  assert.match(main, /更新しました。登録・更新日を本日に変更/);
  assert.match(main, /募集の種別で絞り込み/);
  assert.match(main, /条件に合う募集がありません/);
});
