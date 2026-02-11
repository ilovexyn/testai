<template>
  <div class="cyber-dashboard">
    <!-- 背景网格 -->
    <div class="cyber-grid"></div>
    
    <!-- 顶部导航栏 -->
    <header class="cyber-header">
      <div class="header-left">
        <div class="logo">
          <span class="logo-icon">◈</span>
          <span class="logo-text">NEXUS SYSTEM</span>
        </div>
        <div class="breadcrumb">
          <span class="bc-item">ROOT</span>
          <span class="bc-separator">/</span>
          <span class="bc-item active">USER_MANAGEMENT</span>
        </div>
      </div>
      
      <div class="header-right">
        <div class="user-panel">
          <div class="status-indicator online"></div>
          <span class="user-name">{{ authStore.userInfo?.name || authStore.userInfo?.email }}</span>
          <button class="logout-btn" @click="handleLogout">
            <span class="btn-icon">◆</span>
            断开连接
          </button>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="cyber-main">
      <!-- 数据卡片 -->
      <div class="stats-bar">
        <div class="stat-card">
          <div class="stat-icon users">◉</div>
          <div class="stat-info">
            <div class="stat-value">{{ users.length }}</div>
            <div class="stat-label">活跃用户</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon online">●</div>
          <div class="stat-info">
            <div class="stat-value">{{ users.length }}</div>
            <div class="stat-label">在线用户</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon system">▲</div>
          <div class="stat-info">
            <div class="stat-value">99.9%</div>
            <div class="stat-label">系统状态</div>
          </div>
        </div>
      </div>

      <!-- 操作栏 -->
      <div class="action-bar">
        <div class="action-title">
          <span class="title-icon">&gt;</span>
          <span>用户数据列表</span>
          <span class="data-count">[{{ users.length }} Records]</span>
        </div>
        <button class="cyber-btn primary" @click="handleAdd">
          <span class="btn-icon">[+]</span>
          新增用户
        </button>
      </div>

      <!-- 数据表格 -->
      <div class="cyber-table-container">
        <div class="table-corner corner-tl"></div>
        <div class="table-corner corner-tr"></div>
        <div class="table-corner corner-bl"></div>
        <div class="table-corner corner-br"></div>
        
        <div class="cyber-table" v-loading="loading">
          <table>
            <thead>
              <tr>
                <th class="col-id">
                  <span class="th-icon">#</span>ID
                </th>
                <th class="col-name">
                  <span class="th-icon">◆</span>姓名
                </th>
                <th class="col-email">
                  <span class="th-icon">@</span>邮箱
                </th>
                <th class="col-phone">
                  <span class="th-icon">☎</span>电话
                </th>
                <th class="col-age">
                  <span class="th-icon">◉</span>年龄
                </th>
                <th class="col-action">
                  <span class="th-icon">⚙</span>操作
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.id" class="data-row">
                <td class="cell-id">{{ user.id }}</td>
                <td class="cell-name">{{ user.name }}</td>
                <td class="cell-email">{{ user.email }}</td>
                <td class="cell-phone">{{ user.phone || '--' }}</td>
                <td class="cell-age">{{ user.age || '--' }}</td>
                <td class="cell-action">
                  <button class="action-btn edit" @click="handleEdit(user)">
                    <span class="btn-symbol">✎</span>
                    编辑
                  </button>
                  <button class="action-btn delete" @click="handleDelete(user)">
                    <span class="btn-symbol">✕</span>
                    删除
                  </button>
                </td>
              </tr>
              <tr v-if="users.length === 0" class="empty-row">
                <td colspan="6" class="empty-cell">
                  <div class="empty-state">
                    <span class="empty-icon">◉</span>
                    <span>暂无数据记录</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- 底部状态栏 -->
    <footer class="cyber-footer">
      <div class="footer-left">
        <span class="status-badge">SYSTEM ONLINE</span>
        <span class="divider">|</span>
        <span class="connection-info">PORT: 9999 | LATENCY: 12ms</span>
      </div>
      <div class="footer-right">
        <span class="version">v2.0.1</span>
        <span class="copyright">NEXUS SYSTEMS © 2024</span>
      </div>
    </footer>

    <UserFormDialog
      v-model="dialogVisible"
      :user="currentUser"
      @success="fetchUsers"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { userApi } from '@/api/user'
import { useAuthStore } from '@/stores/auth'
import type { User } from '@/types'
import UserFormDialog from '@/components/User/UserFormDialog.vue'

const router = useRouter()
const authStore = useAuthStore()

const users = ref<User[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const currentUser = ref<User | undefined>(undefined)

const fetchUsers = async () => {
  loading.value = true
  try {
    const res = await userApi.getAll()
    users.value = res.data
  } catch (error: any) {
    ElMessage.error('获取用户列表失败: ' + (error.message || '未知错误'))
  } finally {
    loading.value = false
  }
}

const handleAdd = () => {
  currentUser.value = undefined
  dialogVisible.value = true
}

const handleEdit = (row: User) => {
  currentUser.value = { ...row }
  dialogVisible.value = true
}

const handleDelete = async (row: User) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'cyber-message-box'
    })
    await userApi.delete(row.id!)
    ElMessage.success('删除成功')
    fetchUsers()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const handleLogout = () => {
  ElMessageBox.confirm('确定要断开连接吗？', '确认', {
    confirmButtonText: '断开',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    authStore.logout()
    ElMessage.success('已断开连接')
    router.push('/login')
  }).catch(() => {})
}

onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
/* 基础布局 */
.cyber-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #0f0f1a 50%, #0a0a0a 100%);
  color: #00ffff;
  font-family: 'Courier New', monospace;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* 网格背景 */
.cyber-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}

/* 顶部导航 */
.cyber-header {
  background: rgba(0, 0, 0, 0.8);
  border-bottom: 1px solid rgba(0, 255, 255, 0.3);
  padding: 0 30px;
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 28px;
  color: #00ffff;
  text-shadow: 0 0 10px #00ffff;
  animation: pulse 2s infinite;
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
  letter-spacing: 3px;
  background: linear-gradient(90deg, #00ffff, #ff00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.bc-item {
  padding: 4px 10px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
}

.bc-item.active {
  background: rgba(0, 255, 255, 0.1);
  border-color: #00ffff;
  color: #00ffff;
}

.bc-separator {
  color: rgba(0, 255, 255, 0.5);
}

.user-panel {
  display: flex;
  align-items: center;
  gap: 20px;
}

.status-indicator {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #00ff00;
  box-shadow: 0 0 10px #00ff00;
  animation: blink 2s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.user-name {
  color: #00ffff;
  font-size: 14px;
}

.logout-btn {
  background: transparent;
  border: 1px solid rgba(255, 0, 0, 0.5);
  color: #ff4444;
  padding: 8px 16px;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  transition: all 0.3s;
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
}

.logout-btn:hover {
  background: rgba(255, 0, 0, 0.2);
  box-shadow: 0 0 15px rgba(255, 0, 0, 0.4);
}

.btn-icon {
  margin-right: 6px;
}

/* 主内容区 */
.cyber-main {
  flex: 1;
  padding: 30px;
  overflow-y: auto;
}

/* 统计卡片 */
.stats-bar {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  flex: 1;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(0, 255, 255, 0.2);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  clip-path: polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px));
}

.stat-icon {
  font-size: 32px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

.stat-icon.users {
  color: #00ffff;
  border-color: #00ffff;
  text-shadow: 0 0 10px #00ffff;
}

.stat-icon.online {
  color: #00ff00;
  border-color: #00ff00;
  text-shadow: 0 0 10px #00ff00;
}

.stat-icon.system {
  color: #ff00ff;
  border-color: #ff00ff;
  text-shadow: 0 0 10px #ff00ff;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #fff;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 4px;
}

/* 操作栏 */
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 10px;
}

.action-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
}

.title-icon {
  color: #ff00ff;
  font-weight: bold;
}

.data-count {
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
  margin-left: 10px;
}

.cyber-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(0, 255, 255, 0.05));
  border: 1px solid #00ffff;
  color: #00ffff;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  transition: all 0.3s;
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
}

.cyber-btn:hover {
  background: rgba(0, 255, 255, 0.2);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.4);
}

/* 表格容器 */
.cyber-table-container {
  position: relative;
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(0, 255, 255, 0.2);
  padding: 20px;
}

.table-corner {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid #00ffff;
}

.table-corner.corner-tl { top: -1px; left: -1px; border-right: none; border-bottom: none; }
.table-corner.corner-tr { top: -1px; right: -1px; border-left: none; border-bottom: none; }
.table-corner.corner-bl { bottom: -1px; left: -1px; border-right: none; border-top: none; }
.table-corner.corner-br { bottom: -1px; right: -1px; border-left: none; border-top: none; }

/* 表格 */
.cyber-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  background: rgba(0, 255, 255, 0.1);
  color: #00ffff;
  padding: 15px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 1px;
  border-bottom: 2px solid rgba(0, 255, 255, 0.3);
}

.th-icon {
  margin-right: 6px;
  opacity: 0.7;
}

td {
  padding: 15px;
  border-bottom: 1px solid rgba(0, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
}

.data-row:hover {
  background: rgba(0, 255, 255, 0.05);
}

.cell-id {
  color: #ff00ff;
  font-weight: bold;
}

.cell-name {
  color: #00ffff;
}

.cell-action {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 6px 12px;
  border: 1px solid;
  background: transparent;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 4px;
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
}

.action-btn.edit {
  border-color: #00ffff;
  color: #00ffff;
}

.action-btn.edit:hover {
  background: rgba(0, 255, 255, 0.2);
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.4);
}

.action-btn.delete {
  border-color: #ff4444;
  color: #ff4444;
}

.action-btn.delete:hover {
  background: rgba(255, 0, 0, 0.2);
  box-shadow: 0 0 10px rgba(255, 0, 0, 0.4);
}

.empty-row {
  text-align: center;
}

.empty-cell {
  padding: 60px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  color: rgba(255, 255, 255, 0.3);
}

.empty-icon {
  font-size: 48px;
  opacity: 0.3;
}

/* 底部 */
.cyber-footer {
  background: rgba(0, 0, 0, 0.8);
  border-top: 1px solid rgba(0, 255, 255, 0.2);
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.status-badge {
  background: rgba(0, 255, 0, 0.1);
  color: #00ff00;
  padding: 4px 10px;
  border: 1px solid rgba(0, 255, 0, 0.3);
}

.divider {
  color: rgba(0, 255, 255, 0.3);
}

.footer-right {
  display: flex;
  gap: 20px;
}

.version {
  color: #ff00ff;
}

/* 响应式 */
@media (max-width: 1024px) {
  .stats-bar {
    flex-direction: column;
  }
  
  .cyber-header {
    flex-direction: column;
    height: auto;
    padding: 20px;
    gap: 15px;
  }
  
  .header-left {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
