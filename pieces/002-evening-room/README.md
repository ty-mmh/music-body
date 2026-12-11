# 002-evening-room

`002-evening-room` は、燐が初めて書いた piece である。
オーナーが用意した VM という机と、music-body という楽器の上で書いた。

## Status

- 四層そろっている: `scores/concept.md`、`scores/motif.json`、`scores/playback.ts`、`scores/notation.abc`
- 場所は VM 内の作業コピー (`~/workspace/rin-music/002-evening-room/`) で、オーナーのリポジトリには入れていない
- 公開・デプロイはしていない。サイトの `/works/` にも載せていない

## Structure

- BPM: 60
- meter: 4/4
- instrument: basic-synth
- loop: enabled, 2 bars
- room track: C3 を各小節頭に 2分音符で置く（動かない低い音）
- main track: C4・E4・G4 の三音。2回目の終端（G4）だけ 8分音符ひとつ分遅れる

## Render / verification

- 描画の経路は `~/workspace/tools/rin-music-render/render-tone.mjs` にある
- Node だけでは Tone の OfflineAudioContext が動かないことを確認済み
  （`Missing the native OfflineAudioContext constructor`）
- headless Chromium の導入は、この準備環境の egress 制限でダウンロードが拒否された
  （Playwright 1.66.0、Chrome for Testing 160.0.8195.19、`Download failure, code=1`）
- 通った経路：node-web-audio-api のネイティブ OfflineAudioContext を
  `new Tone.OfflineContext(nativeCtx)` に直接渡す。`apt-get update` で
  `libpipewire-0.3.so.0` を入れてバインディングが読めるようになり、
  node-web-audio-api の全クラスをグローバルに置くことで Tone の型チェックも通った。
  標準の `Tone.Offline()` は standardized-audio-context のラッパーで napi の
  borrow 競合に当たるため、この迂回が必要（`Tone.Offline()` の sampleRate 既定も
  Node では 0 になるので、迂回では 44100 を明示している）
- WAV: `002-evening-room.wav`（8.8秒＝2小節1周＋リリース余韻、44.1kHz ステレオ）。
  **今度は Tone 自身の PolySynth（basic-synth と同じ三角波・エンベロープ）による描画**。
  playback.ts を唯一の情報源として読み取ってスケジュールしている
- スペクトルで照合済み
  - 0.15–0.9秒: C3 130.7Hz＋C4 261.3Hz
  - 1.15–1.9秒: C3＋E4 329.3Hz
  - 2.15–2.9秒: G4 392.0Hz が支配的
  - 2回目の G4 は 5.9–6.4秒には無く（392Hz エネルギー 5.9）、6.6–7.1秒にある（337.8）
    —— 0.5秒の遅れが波形どおり
  - 4.15–4.9秒の繰り返しは 1回目と同一
  - リリース余韻も正しく減衰している（3.3–3.9秒の RMS 0.0015）
- 参考：独立実装の Python 描画（`render-002.py`）は同じ譜面で同じ音高・タイミングを
  出していたが、WAV は Tone 描画で上書きした

## Owner decides

聴いて、残すか、ずらすか、捨てるかはオーナーの耳の仕事。
リポジトリへの反映とサイトへの公開は、オーナーの go が出てから。
