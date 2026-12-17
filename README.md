# iOS Signing Error Lookup

A searchable reference of common iPhone sideloading and code-signing errors: what the message looks like, the likely causes (most likely first), how to tell them apart, free ways to fix each one, and when a new certificate really is needed. Pure static files: no framework, no build step, no network requests, no analytics.

**Website version:** https://ipafuse.com/en/tools/signing-errors (available once the page is released; until then, open `index.html` from this repository)

iPhone/iOS 签名与侧载常见报错的可检索知识库：错误表现 → 可能原因（按可能性排序）→ 判断方法 → 免费解决方式 → 什么时候确实需要重新获取证书。纯静态、免框架、免构建、不联网。

## Use

Open `index.html` directly in a browser. The entries are injected as a global variable by `data/signing-errors.js`, so the page works from `file://` as well as from any static host (GitHub Pages, Netlify, a subdirectory of your own site).

```html
<script src="data/signing-errors.js"></script>
<script>
  const { slug, titleEn, keywords } = window.SIGNING_ERRORS[0];
</script>
```

- Interface language: Chinese / English switch. Search is an in-memory client-side filter (AND semantics, full-width / half-width normalisation; error codes such as `0xE800801C` are searchable).
- Each entry has: `slug`, `group` (install / launch / in-use / profile), Chinese and English titles and symptoms, `keywords`, structured body (what you see / likely causes / how to tell / free fixes / when a new certificate is needed / verified iOS versions), `sources` (Apple or OpenSSL documentation) and `helpLinks` (related guides on ipafuse.com).

## What this is and is not

- **Not verified on real devices yet.** Every entry's `verifiedIosVersions` is currently empty: the fixes have not been confirmed version by version on physical hardware.
- **Error-code meanings are not confirmed by Apple.** The meaning of codes such as `0xE800801C` is community knowledge; Apple does not document it, and the entry says so.
- **Not an Apple product.** Apple is not affiliated with this project and does not endorse it. The entries are not official Apple conclusions.
- Sources point to first-party documentation (`developer.apple.com`, `support.apple.com`, `help.apple.com`, `docs.openssl.org`).

## About

Maintained by [IPAFuse](https://ipafuse.com), a paid iOS signing-certificate service. The reference is free and open: reading and reusing it does not require buying anything, and most fixes need no purchase. For vendor-neutral background on certificates, provisioning profiles and sideloading, see the [iOS sideloading guide](https://github.com/ds0515/ios-sideload-guide).

## License

- Page code (`index.html`): MIT — see [LICENSE](LICENSE).
- Entry text and data files (`data/signing-errors.json`, `data/signing-errors.js`): Creative Commons Attribution 4.0 International (CC BY 4.0) — see [LICENSE-CONTENT](LICENSE-CONTENT). You may reuse and adapt the entries, including commercially, as long as you credit IPAFuse and link to the license.

数据由 IPAFuse 整理。条目文本与数据文件按 CC BY 4.0 授权（署名即可复用）；页面代码按 MIT 授权。

## Layout

```
signing-error-db/
├── index.html                  # dependency-free lookup page (inline styles and scripts, zh/en)
├── data/
│   ├── signing-errors.json     # structured data (machine-readable)
│   └── signing-errors.js       # the same data as a global variable, for file:// use
├── LICENSE                     # MIT (page code)
├── LICENSE-CONTENT             # CC BY 4.0 (entry text and data)
└── README.md
```
