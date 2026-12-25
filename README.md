# whoami · 慢慢认识自己

纯静态网站，没有 build step，不需要 Node、不需要安装任何东西。

## 文件

```
index.html        整个网站（版面 + 逻辑 + 三语介面文字）
lang/zh.js        中文的测验内容（题目、类型、配对文案）
lang/en.js        英文
lang/ko.js        韩文
chars/m/*.webp    男生角色（恋爱节奏档案）
chars/f/*.webp    女生角色
chars/a/*.webp    动物角色（内心世界地图）
og.png            分享到 IG / WhatsApp 时的预览图
```

## 部署到 Cloudflare Pages

1. 把这个资料夹**里面的东西**推成一个 GitHub repo（根目录要直接看到 index.html）
2. Cloudflare → Workers & Pages → Create application → Pages → Connect to Git
3. Framework preset 选 `None`，Build command 留空，Build output directory 填 `/`
4. Deploy

之后 git push 就会自动重新部署。

## 改文案

改 `lang/` 底下对应语言的档案就好，不用动 index.html。
三个语言档的结构完全一样，照着改即可。

## 改介面文字（按钮、标题那些）

在 index.html 最上面的 `const UI = {` 区块，分 zh / en / ko 三份。

## 换角色图

覆盖 `chars/` 里对应的 .webp 就好，档名要一样。
建议 420×420、透明底。

## 加新测验

1. 三个语言档各加一份测验内容（照 love / inner 的结构）
2. index.html 的 `TEST_META` 加对应设定
3. `TEST_IDS` 阵列加上新的 id

4. 把该测验从三个语言档的 `soonList` 里移除（不然会同时出现「现在玩」和「即将推出」两张卡）

配对码不必动。编码空间固定是 31³ = 29791，上限 `MAXV` 已经一次留到 16 个测验，
所以旧的码永远解得出来 — 唯一的规则是新测验的 `idx` 要往后排，不要去改已有测验的 idx。
