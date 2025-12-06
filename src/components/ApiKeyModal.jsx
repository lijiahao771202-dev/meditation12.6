/**
 * @description OpenAI API Key 输入弹窗组件（液态玻璃风格）
 * @notes 采用 CSS Modules 严格样式隔离；移动优先的响应式布局；不在控制台打印或持久化任何敏感信息。
 */
import { useState } from 'react'
import styles from './ApiKeyModal.module.css'

export default function ApiKeyModal({ visible, onCancel, onSave }) {
  const [val, setVal] = useState('')
  const [err, setErr] = useState('')

  if (!visible) return null

  const handleSave = () => {
    const s = (val || '').trim()
    if (!s) {
      setErr('请输入有效的 OpenAI API Key')
      return
    }
    setErr('')
    onSave?.(s)
  }

  return (
    <div className={styles.overlay} aria-modal="true" role="dialog">
      <div className={styles.modal}>
        <div className={styles.title}>请输入 OpenAI API Key</div>
        <div className={styles.desc}>用于调用 DeepSeek 模型（浏览器直连）。你的密钥仅用于本机运行，不会上传。</div>
        <input
          className={styles.input}
          type="password"
          autoComplete="off"
          placeholder="sk-..."
          value={val}
          onChange={(e) => setVal(e.target.value)}
        />
        {err && <div className={styles.error}>{err}</div>}
        <div className={styles.help}>提示：你可在后续设置中随时更改；为安全起见，建议仅在本地环境使用浏览器直连。</div>
        <div className={styles.actions}>
          <button className={styles.btnSecondary} onClick={onCancel}>取消</button>
          <button className={styles.btnPrimary} onClick={handleSave}>保存并继续</button>
        </div>
      </div>
    </div>
  )
}

