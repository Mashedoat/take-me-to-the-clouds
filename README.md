# Take Me to the Clouds ✈️

## Terre des hommes et Sol · v0.5

**Leira & Sol**　·　[翻开给 Sol 的一页](For-Sol.md)

纪念版保留了 Catalina 的英文飞行日志、课程笔记、错题与当时的学习进度。展开岛屿下方的四栏可以直接阅读。这里也保存了 [Sol 的 v0.2 原版](terre-des-hommes-et-sol/Sol-v0.2/) 和 [Before We Fly v0.4](terre-des-hommes-et-sol/Before-We-Fly.html)。发布时请保留整个目录。

新版入口是 [terre-des-hommes-et-sol/index.html](terre-des-hommes-et-sol/index.html)。直接用浏览器打开即可。根目录的 index.html 仍是早期独立测验。

### 发布新版

- 静态托管的发布目录选 `terre-des-hommes-et-sol/`，入口为其中的 `index.html`。无需构建命令、依赖、密钥或后端。若已有个人网站，可将这个目录单独挂到子路径。
- 本地预览可在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1 --directory terre-des-hommes-et-sol`，再访问 http://127.0.0.1:8000/ 。
- 页面内嵌图示、测验、脚本及模拟器。若宿主设置了严格的内容安全策略，请在目标站点测试内联脚本、iframe srcdoc、WebAssembly 和本地图片预览。
- 运行 `node tests/clouds-v05.mjs` 检查三个场景的启动、暂停和退出。这个测试用软件绘制并模拟 WebGL 不可用的情况。部署预览中再检查拨云、行前练习、交卷、手记预览和进出机库。

### 机库和手记

进机库后可选 North Field、Free flight 或 Sunbreak Bay。按 C 换座舱，L 换天色，P 暂停，G 切换自动飞行。点「回地面学校」退出。模拟器是虚构的娱乐体验，图示和课程仅供学习，不可用于实际飞行。

手记和照片只在当前页面预览，刷新后清空。打印或导出文件留在自己的设备。模拟器可以使用浏览器本地存储。页面没有成绩或照片上传接口。

模拟器改编自 [Bytewing v1.0.1](https://github.com/jamesarslan/bytewing/tree/09682971e28f8b426addf9f4e9a5129f7476a0c9)，保留 [James Arslan 的 MIT 许可](terre-des-hommes-et-sol/Bytewing-LICENSE.txt)，增加了场景选择、低功耗设置和软件渲染选项。

---

## 原版独立测验

一个中英混合的飞行知识练习小游戏。每轮随机抽取 10 道题，交卷后显示得分、解析和错题；部分计算题自动换数字。包含 METAR、天气、空域、VFR minimums 和基础空气动力学。

## 给未来的 GPT 会话

把这个仓库链接发给新会话即可：
https://github.com/Mashedoat/take-me-to-the-clouds

可以这样说：

> 请读取这个仓库的 README。若你的环境支持静态网页预览，请运行根目录 index.html，让我玩 Take Me to the Clouds；如果不能运行网页，请依据 questions.js 的题库在对话里每次出一道题，等我回答后讲解。不要索取或公开我的历史成绩。

公开仓库方便有联网或 GitHub 读取能力的会话获取源码，但不能保证每个 GPT 会话都有联网、代码执行或网页渲染能力。没有这些能力时，可以下载仓库后把相关文件交给会话，或直接在自己的浏览器运行。

## 立即在本地玩

无需账户、API key、npm 安装或构建。

1. 下载仓库 ZIP 并解压，或运行：
   `git clone https://github.com/Mashedoat/take-me-to-the-clouds.git`
2. 用浏览器打开根目录 `index.html`。请保持其他文件的相对位置。
3. 如果预览环境需要 HTTP，在仓库根目录运行：
   `python3 -m http.server 8000 --bind 127.0.0.1`
4. 打开 http://127.0.0.1:8000 。

点击“开始 10 题挑战”，选完答案后交卷；“再来一轮”可开始新练习。“Export Attempt (.json)”会下载本轮成绩到你自己的设备。

## 静态托管 / GitHub Pages

所有运行文件都在根目录，可由普通静态网页服务器直接提供，不需要后端。
GitHub Pages 如需启用：仓库 Settings → Pages → Deploy from a branch → `main` → `/ (root)`。
只有 Pages 设置成功且部署完成后，GitHub 才会提供可玩的网页地址；源码公开不等于 Pages 已上线。

## 文件

- `index.html`：网页入口、学习笔记和安全提示。
- `style.css`：样式。
- `questions.js`：17 道固定题和 3 类随机题生成器。
- `app.js`：随机抽题、评分、解析和本轮 JSON 导出。
- `assets/lessons/class-b-wedding-cake.svg`：原创教学示意图。
- `test.cjs`：Node.js 内置模块测试，无外部依赖。运行 `node test.cjs`。

题库与页面由此处的静态文件定义，不调用大模型 API。修改题库后请运行测试；测试检查结构、选项去重和计算参数，并不能替代专业知识审核。

## 隐私与安全

游戏不包含个人历史错题、私人飞行日志、账户信息或凭据。没有分析追踪、远程成绩接口、cookie 或 localStorage；本轮数据只保存在当前页面内存，刷新即清空。你主动导出的 JSON 含作答与时间，属于自己的学习记录，不建议提交到公开仓库。网页托管方可能按其政策记录普通访问日志。

仅供学习，不可用于实际飞行、天气判断、导航或放行决策，不替代 CFI、正式天气简报、当前航图、法规或 PIC 判断。题目基于美国 FAA 知识框架，示意图不按比例绘制且不能作为航图。实际适用规则、例外和更新必须以当前官方资料为准。

参考：FAA Pilot’s Handbook of Aeronautical Knowledge、FAA Aeronautical Chart User’s Guide，以及 [14 CFR §91.155](https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-B/section-91.155)。

## 来源与归属

项目保存在 Mashedoat 的仓库。此公开版本来自既有 Take Me to the Clouds 静态试玩版本，源版本标识为 `434af1ccf420401851cfb8948a4f02a15a3d38ce`；原提交作者为 Codex。保留原游戏、题库、样式与图示，公开发布时补充本说明，并将页面的 PRIVATE PLAYTEST 标签改为 PUBLIC PLAYTEST。

未擅自添加新的开源许可证；公开可读不等于授予额外的再分发许可。
