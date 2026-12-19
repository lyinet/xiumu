# xiumu · 木灵

[访问网站](https://xiumu.com) · [作品封面](collection.jpg)

木灵带你浏览八件作品。滚轮、方向键或触屏滑动可以切换场景，点击木灵能听到每一幕的配音。点击作品名称进入独立的产品页。

![木灵与八件作品](collection.jpg)

## 本地运行

在仓库根目录运行以下命令，再访问 http://localhost:8000/ 。不需要安装前端依赖或配置密钥。

    python3 -m http.server 8000 --bind 127.0.0.1

## 文件与部署

- index.html、life.js、life.css：主页场景、动画、声音和交互。forest/ 下的录音按场景编号，替换录音时也要更新 life.js 中对应的振幅数据。
- data.js：作品资料。各产品目录下的 index.html 和 cover.jpg 分别用于发布页与分享预览；修改资料时需同步静态页。
- release.js、release.css：产品页演示与样式。演示使用示例数据。

将仓库根目录作为静态站点根目录，保留文件夹层级。使用其他域名时，替换 HTML 中的 canonical、Open Graph 和 X 卡片地址。

## 许可

本仓库中的 HTML、CSS、JavaScript 程序代码按 MIT 许可证开放。木灵形象、商标、音频、截图、封面及其他美术素材不包含在代码许可中，相关权利归各自权利人所有。
