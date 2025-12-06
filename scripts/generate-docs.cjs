/**
 * @description 交接文档生成脚本（生成 .docx 文件到 Medtronic/技术文档/）
 */
const path = require('path')
const fs = require('fs')
const { Document, Packer, Paragraph, HeadingLevel, TextRun } = require('docx')

function h(level, text) { return new Paragraph({ text, heading: level }) }
function p(text) { return new Paragraph({ children: [new TextRun(text)] }) }

async function writeDocx(doc, filename) {
  const outDir = path.resolve(__dirname, '../技术文档')
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })
  const buffer = await Packer.toBuffer(doc)
  fs.writeFileSync(path.join(outDir, filename), buffer)
}

async function make技术文档() {
  const doc = new Document({ sections: [{ children: [
    h(HeadingLevel.TITLE, '技术文档（Medtronic 冥想应用）'),
    h(HeadingLevel.HEADING_1, '架构总览'),
    p('前端：Vite + React；CSS Modules；液态玻璃 UI；移动优先响应式。'),
    p('AI：OpenAI JS 客户端直连 DeepSeek（baseURL: https://api.deepseek.com）。'),
    p('TTS：后端 edge-tts + websockets；前端 WebSocket 拉流 + Web Audio 排程 + SpeechSynthesis 回退。'),
    h(HeadingLevel.HEADING_1, '代码结构与关键文件'),
    p('页面：src/pages/Agent.jsx、src/pages/GenerateScript.jsx、VoiceCall.jsx、Home.jsx'),
    p('组件：src/components/WaterDropBall.jsx、DanmuStream.jsx、ApiKeyModal.jsx'),
    p('工具：src/utils/guidedTTS.js（分段解析、拉流、排程、回退）'),
    p('后端：server/app.py（0.0.0.0:8008）、server/test_ws_client.py（连通性测试）'),
    h(HeadingLevel.HEADING_1, '运行环境与依赖'),
    p('前端：npm install、npm run dev；后端：python3 server/app.py；pip 依赖 edge-tts、websockets。'),
    h(HeadingLevel.HEADING_1, '配置与密钥管理'),
    p('API Key 弹窗与 localStorage；生产建议后端代理调用避免在浏览器暴露密钥。'),
    h(HeadingLevel.HEADING_1, 'TTS 音频拉流与排程机制'),
    p('WebSocket 收流 → 关闭后统一解码 → AudioBufferSourceNode.start(time) 分段排程；预取深度 2。'),
    h(HeadingLevel.HEADING_1, '错误处理与日志'),
    p('超时/错误/无数据/解码失败的明确提示；自动回退浏览器语音，不中断播放。'),
    h(HeadingLevel.HEADING_1, '部署与运维'),
    p('端口与地址：前端 5175；后端 ws://localhost:8008（监听 0.0.0.0）。'),
    h(HeadingLevel.HEADING_1, '测试与验证'),
    p('server/test_ws_client.py 统计音频字节数；页面手动验证生成与播放。'),
    h(HeadingLevel.HEADING_1, '后续迭代建议'),
    p('抽象 Hook、环境变量、CI/CD；完善测试覆盖与埋点统计。'),
  ]}]})
  await writeDocx(doc, '技术文档.docx')
}

async function make功能文档() {
  const doc = new Document({ sections: [{ children: [
    h(HeadingLevel.TITLE, '功能文档（Medtronic 冥想应用）'),
    h(HeadingLevel.HEADING_1, '页面与组件功能'),
    p('智能体页：冥想类型卡片导航；系统提示词编辑；聊天窗口；语音通话入口；更改 API Key；播放控制。'),
    p('脚本生成页：按类型预置提示词；自动生成与播放；提示词折叠；波形可视化；更改 API Key。'),
    p('水滴组件：呼吸三阶段动画与标签显示。'),
    h(HeadingLevel.HEADING_1, '语音引导功能'),
    p('文本分段解析：[pause:...]、[rate:...] 与标点停顿映射；合并连续停顿。'),
    p('播放时序：先停顿后音频段；音频段按 Buffer 时长累加排程；预取维持连续。'),
    h(HeadingLevel.HEADING_1, 'API Key 行为'),
    p('缺失时弹窗；更改入口始终可用；保存到 localStorage；调用前校验。'),
    h(HeadingLevel.HEADING_1, '错误与回退'),
    p('WebSocket 失败或无数据：提示用户并回退到浏览器语音，保障完整朗读。'),
  ]}]})
  await writeDocx(doc, '功能文档.docx')
}

async function make需求文档() {
  const doc = new Document({ sections: [{ children: [
    h(HeadingLevel.TITLE, '需求文档（Medtronic 冥想应用）'),
    h(HeadingLevel.HEADING_1, '项目背景与目标'),
    p('提供可交互的冥想体验：预设主题、AI 生成脚本、语音引导播放。'),
    h(HeadingLevel.HEADING_1, '用户角色'),
    p('终端用户 / 内容编辑者 / 开发与运维。'),
    h(HeadingLevel.HEADING_1, '核心功能需求'),
    p('类型浏览与跳转；AI 脚本生成；语音引导播放；语音与参数选择；API Key 管理。'),
    h(HeadingLevel.HEADING_1, '非功能需求'),
    p('响应式布局；样式隔离；液态玻璃 UI；安全与性能；可用性。'),
    h(HeadingLevel.HEADING_1, '交互流程与验收'),
    p('选择类型 → 生成脚本 → 引导播放 → 调整参数 → 完成。'),
    h(HeadingLevel.HEADING_1, '依赖与约束'),
    p('后端 TTS 服务可用性；网络；大文件管理建议；Key 管理策略。'),
  ]}]})
  await writeDocx(doc, '需求文档.docx')
}

async function make使用文档() {
  const doc = new Document({ sections: [{ children: [
    h(HeadingLevel.TITLE, '软件使用文档（Medtronic 冥想应用）'),
    h(HeadingLevel.HEADING_1, '安装与启动'),
    p('前端：npm install && npm run dev；后端：python3 server/app.py。'),
    h(HeadingLevel.HEADING_1, '首次运行与密钥配置'),
    p('进入页面若缺失密钥将弹窗；可点击“更改 API Key”入口随时更新。'),
    h(HeadingLevel.HEADING_1, '使用向导'),
    p('选择冥想类型 → 生成脚本 → 点击开始引导；调整语速与音高；查看波形。'),
    h(HeadingLevel.HEADING_1, '常见问题与排查'),
    p('后端未启动：提示并回退语音；无音频：检查 ws://localhost:8008；Key 缺失：弹窗输入。'),
    h(HeadingLevel.HEADING_1, '备份与更新'),
    p('更新依赖并拉取最新代码；建议使用 Git LFS 管理大音频文件。'),
  ]}]})
  await writeDocx(doc, '使用文档.docx')
}

(async () => {
  await make技术文档()
  await make功能文档()
  await make需求文档()
  await make使用文档()
  console.log('DOCX 文档已生成到 Medtronic/技术文档')
})()

