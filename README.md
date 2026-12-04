# 努力値ノート

[ツールを開く](https://neziki2149.github.io/firered-ev-note/)

ファイアレッド向けの非公式ツール。index.html 単体で動作します。データはブラウザの IndexedDB に保存します。サイトデータを削除する前に JSON を書き出してください。

## 記録のしかた

1. 手持ちを登録し、「加算対象」で戦闘に出た個体を選びます。がくしゅうそうちを持つ個体は自動で対象になります。
2. 倒した相手の名前を1回押します。「図鑑・検索」の☆で、よく倒す相手を固定できます。
3. ミスを確認するときは「履歴」で日付や個体を選びます。「操作の目印」では、同じ相手を3秒以内に続けて記録した操作や、取消・訂正した記録を絞り込めます。

## 既存データの引き継ぎ

同じブラウザで同じ公開URLを開くと、手持ち・控え・固定リスト・全操作履歴をそのまま使えます。端末やブラウザを変えるときは「保存・使い方」からJSONを書き出して復元してください。

公開先のオリジン、IndexedDBの名前 `firered-ev-note-v1`、バージョン `1`、ストア `meta` と `events`、バックアップ識別子 `fr-note-1` を維持しています。画面の表示や絞り込みでは育成記録を書き換えません。

## 開発時の互換性テスト

PlaywrightとChromiumが使える環境で、履歴を含むこのリポジトリをクローンし、`node tests/upgrade.cjs` を実行します。旧版2種類で作った仮の育成記録を同じテスト用ブラウザで引き継ぎ、バックアップの完全一致、追加記録、再読み込みを確認します。実際のユーザーのデータにはアクセスしません。

## 参照データ

- [pret/pokefirered](https://github.com/pret/pokefirered) の src/data/pokemon/species_info.h、include/constants/pokedex.h、src/pokemon.c、src/battle_script_commands.c
- [PokéAPI](https://github.com/PokeAPI/pokeapi) の pokemon_species_names.csv（日本語名）
