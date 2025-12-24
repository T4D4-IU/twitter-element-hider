// 動的に追加される要素も非表示にするための監視
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === 1) { // Element node
        // 追加されたノード自体が対象の場合
        if (node.matches && node.matches('div.css-175oi2r.r-rki7wi.r-1ba6zt5.r-u8s1d.r-c97pre')) {
          node.style.display = 'none';
        }
        // 追加されたノードの子孫に対象がある場合
        if (node.querySelectorAll) {
          const elements = node.querySelectorAll('div.css-175oi2r.r-rki7wi.r-1ba6zt5.r-u8s1d.r-c97pre');
          elements.forEach(el => {
            el.style.display = 'none';
          });
        }
      }
    });
  });
});

// ページ全体を監視
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

// 既存の要素を非表示にする
function hideExistingElements() {
  const elements = document.querySelectorAll('div.css-175oi2r.r-rki7wi.r-1ba6zt5.r-u8s1d.r-c97pre');
  elements.forEach(el => {
    el.style.display = 'none';
  });
}

// ページロード時と定期的にチェック
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hideExistingElements);
} else {
  hideExistingElements();
}

// 念のため、少し遅延して再度チェック
setTimeout(hideExistingElements, 1000);
setTimeout(hideExistingElements, 3000);
