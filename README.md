# delete-image-edit-button

2025/12/24~Twitterで画像上に表示されるようになった「画像を編集」ボタンが表示されなくなります。

## インストール方法

### Chrome/Edge
1. `chrome://extensions/` を開く
2. 右上の「デベロッパーモード」をONにする
3. 「パッケージ化されていない拡張機能を読み込む」をクリック
4. このフォルダ（delete-image-edit-button）を選択

### Firefox
1. `about:debugging#/runtime/this-firefox` を開く
2. 「一時的なアドオンを読み込む」をクリック
3. このフォルダ内の `manifest.json` を選択

## 対象要素

以下のクラスを持つ `div` 要素を非表示にします：
- `css-175oi2r r-rki7wi r-1ba6zt5 r-u8s1d r-c97pre`

## カスタマイズ

他の要素も非表示にしたい場合は、`hide.css` と `content.js` にセレクタを追加してください。
