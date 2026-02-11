<template>
  <div class="cyber-login">
    <!-- 背景网格 -->
    <div class="cyber-grid"></div>
    
    <!-- 浮动元素 -->
    <div class="floating-elements">
      <div class="float-item" style="top: 10%; left: 10%;">◆</div>
      <div class="float-item" style="top: 20%; right: 15%;">▲</div>
      <div class="float-item" style="bottom: 30%; left: 5%;">●</div>
      <div class="float-item" style="bottom: 15%; right: 10%;">◆</div>
    </div>

    <!-- 主卡片 -->
    <div class="cyber-card">
      <!-- 角落装饰 -->
      <div class="corner corner-tl"></div>
      <div class="corner corner-tr"></div>
      <div class="corner corner-bl"></div>
      <div class="corner corner-br"></div>
      
      <!-- 扫描线效果 -->
      <div class="scan-line"></div>
      
      <!-- 标题区域 -->
      <div class="cyber-header">
        <div class="cyber-title">
          <span class="glitch" data-text="SYSTEM LOGIN">SYSTEM LOGIN</span>
        </div>
        <div class="cyber-subtitle">// 用户认证系统 v2.0</div>
      </div>

      <!-- 表单区域 -->
      <div class="cyber-form">
        <div class="input-group">
          <label class="cyber-label">
            <span class="label-icon">&gt;</span>
            EMAIL_ID
          </label>
          <div class="input-wrapper">
            <input
              v-model="form.email"
              type="text"
              class="cyber-input"
              placeholder="输入邮箱地址..."
              @keyup.enter="handleSubmit"
            />
            <div class="input-border"></div>
          </div>
        </div>

        <div class="input-group">
          <label class="cyber-label">
            <span class="label-icon">&gt;</span>
            PASSWORD_KEY
          </label>
          <div class="input-wrapper">
            <input
              v-model="form.password"
              type="password"
              class="cyber-input"
              placeholder="输入访问密钥..."
              @keyup.enter="handleSubmit"
            />
            <div class="input-border"></div>
          </div>
        </div>

        <!-- 登录按钮 -->
        <button
          class="cyber-button"
          :class="{ 'loading': loading }"
          @click="handleSubmit"
          :disabled="loading"
        >
          <span class="btn-text">{{ loading ? 'AUTHENTICATING...' : 'ACCESS GRANTED' }}</span>
          <div class="btn-glitch"></div>
          <div class="btn-border"></div>
        </button>

        <!-- 底部链接 -->
        <div class="cyber-footer">
          <span class="footer-text">未检测到身份凭证?</span>
          <button class="cyber-link" @click="goToRegister">
            <span class="link-icon">[+]</span>
            注册新账户
          </button>
        </div>
      </div>

      <!-- 状态指示器 -->
      <div class="status-indicators">
        <div class="status-item">
          <div class="status-light green"></div>
          <span>SECURE</span>
        </div>
        <div class="status-item">
          <div class="status-light cyan"></div>
          <span>ENCRYPTED</span>
        </div>
        <div class="status-item">
          <div class="status-light purple"></div>
          <span>ONLINE</span>
        </div>
      </div>
    </div>

    <!-- 底部装饰文字 -->
    <div class="cyber-bottom-text">
      SECURE CONNECTION ESTABLISHED // PORT: 9999 // PROTOCOL: HTTPS
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const form = ref({
  email: '',
  password: ''
})

const handleSubmit = async () => {
  if (!form.value.email || !form.value.password) {
    ElMessage.error('请输入邮箱和密码')
    return
  }

  loading.value = true
  try {
    await authStore.login(form.value)
    ElMessage.success('登录成功')
    router.push('/users')
  } catch (error) {
    ElMessage.error('登录失败，请检查邮箱和密码')
  } finally {
    loading.value = false
  }
}

const goToRegister = () => {
  ElMessage.info('注册功能即将上线')
}
</script>

<style scoped>
/* 基础背景 */
.cyber-login {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%);
  position: relative;
  overflow: hidden;
  font-family: 'Courier New', monospace;
}

/* 网格背景 */
.cyber-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
  100% { transform: perspective(500px) rotateX(60deg) translateY(50px); }
}

/* 浮动元素 */
.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.float-item {
  position: absolute;
  color: rgba(0, 255, 255, 0.1);
  font-size: 24px;
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* 主卡片 */
.cyber-card {
  position: relative;
  width: 480px;
  background: rgba(10, 10, 20, 0.9);
  border: 1px solid rgba(0, 255, 255, 0.3);
  padding: 40px;
  clip-path: polygon(
    0 20px, 20px 0,
    calc(100% - 20px) 0, 100% 20px,
    100% calc(100% - 20px), calc(100% - 20px) 100%,
    20px 100%, 0 calc(100% - 20px)
  );
  box-shadow: 
    0 0 30px rgba(0, 255, 255, 0.1),
    inset 0 0 30px rgba(0, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

/* 角落装饰 */
.corner {
  position: absolute;
  width: 30px;
  height: 30px;
  border: 2px solid #00ffff;
}

.corner-tl { top: 10px; left: 10px; border-right: none; border-bottom: none; }
.corner-tr { top: 10px; right: 10px; border-left: none; border-bottom: none; }
.corner-bl { bottom: 10px; left: 10px; border-right: none; border-top: none; }
.corner-br { bottom: 10px; right: 10px; border-left: none; border-top: none; }

/* 扫描线 */
.scan-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00ffff, transparent);
  animation: scan 3s linear infinite;
  opacity: 0.5;
}

@keyframes scan {
  0% { top: 0; }
  100% { top: 100%; }
}

/* 标题区域 */
.cyber-header {
  text-align: center;
  margin-bottom: 40px;
}

.cyber-title {
  font-size: 32px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 10px;
}

.glitch {
  position: relative;
  color: #00ffff;
  text-shadow: 
    0 0 10px #00ffff,
    0 0 20px #00ffff,
    0 0 40px #00ffff;
  animation: glitch 2s infinite;
}

@keyframes glitch {
  0%, 90%, 100% { transform: translate(0); }
  92% { transform: translate(-2px, 2px); }
  94% { transform: translate(2px, -2px); }
  96% { transform: translate(-2px, -2px); }
  98% { transform: translate(2px, 2px); }
}

.cyber-subtitle {
  color: rgba(0, 255, 255, 0.5);
  font-size: 12px;
  letter-spacing: 2px;
}

/* 表单区域 */
.cyber-form {
  margin-bottom: 30px;
}

.input-group {
  margin-bottom: 25px;
}

.cyber-label {
  display: block;
  color: #00ffff;
  font-size: 11px;
  letter-spacing: 2px;
  margin-bottom: 8px;
  font-weight: bold;
}

.label-icon {
  color: #ff00ff;
  margin-right: 8px;
}

.input-wrapper {
  position: relative;
}

.cyber-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  outline: none;
  transition: all 0.3s;
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
}

.cyber-input::placeholder {
  color: rgba(0, 255, 255, 0.3);
}

.cyber-input:focus {
  border-color: #00ffff;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.3);
  background: rgba(0, 255, 255, 0.05);
}

.input-border {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #00ffff, #ff00ff);
  transition: width 0.3s;
}

.cyber-input:focus + .input-border {
  width: 100%;
}

/* 按钮 */
.cyber-button {
  width: 100%;
  padding: 15px;
  margin-top: 20px;
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1));
  border: 2px solid #00ffff;
  color: #00ffff;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 3px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  clip-path: polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px));
}

.cyber-button:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.2), rgba(255, 0, 255, 0.2));
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.4);
  text-shadow: 0 0 10px #00ffff;
  transform: translateY(-2px);
}

.cyber-button:active:not(:disabled) {
  transform: translateY(0);
}

.cyber-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-glitch {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.cyber-button:hover .btn-glitch {
  left: 100%;
}

/* 底部链接 */
.cyber-footer {
  text-align: center;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 255, 255, 0.2);
}

.footer-text {
  color: rgba(255, 255, 255, 0.4);
  font-size: 11px;
  margin-right: 10px;
}

.cyber-link {
  background: transparent;
  border: none;
  color: #ff00ff;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
  letter-spacing: 1px;
}

.cyber-link:hover {
  color: #ff66ff;
  text-shadow: 0 0 10px #ff00ff;
}

.link-icon {
  color: #00ffff;
  margin-right: 5px;
}

/* 状态指示器 */
.status-indicators {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 255, 255, 0.2);
}

.status-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 1px;
}

.status-light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.status-light.green {
  background: #00ff00;
  box-shadow: 0 0 10px #00ff00;
}

.status-light.cyan {
  background: #00ffff;
  box-shadow: 0 0 10px #00ffff;
}

.status-light.purple {
  background: #ff00ff;
  box-shadow: 0 0 10px #ff00ff;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* 底部文字 */
.cyber-bottom-text {
  position: absolute;
  bottom: 20px;
  color: rgba(0, 255, 255, 0.3);
  font-size: 10px;
  letter-spacing: 2px;
  animation: blink 3s infinite;
}

@keyframes blink {
  0%, 50%, 100% { opacity: 0.3; }
  25%, 75% { opacity: 0.6; }
}

/* 响应式 */
@media (max-width: 520px) {
  .cyber-card {
    width: 90%;
    padding: 30px 20px;
  }
  
  .cyber-title {
    font-size: 24px;
  }
  
  .status-indicators {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
