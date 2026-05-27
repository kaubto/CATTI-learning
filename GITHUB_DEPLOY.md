# MTC学习助手 - GitHub Pages 部署指南

## 📋 部署前检查清单

请确保 `d:\solo` 文件夹包含以下**所有文件**：

```
d:\solo\
├── index.html          ✅ 主页面
├── app.js             ✅ 应用逻辑
├── data.js            ✅ 数据文件
├── manifest.json      ✅ PWA配置
├── sw.js             ✅ 服务工作者
└── README.md         ✅ 项目说明（可选）
```

---

## 🚀 详细部署步骤

### 步骤1：创建GitHub账号
访问 https://github.com 注册账号（如果已有账号请跳过）

### 步骤2：创建新仓库

1. 登录后，点击右上角 **"+"** → **"New repository"**
2. 填写信息：
   - **Repository name**: `mtc-learning` （或其他名称，只能用字母、数字和连字符）
   - **Description**: `MTC学习助手 - 题目练习与术语学习`
   - **选择**: Public（公开）
   - **❌ 不要勾选**: "Initialize this repository with a README"
3. 点击 **"Create repository"**

### 步骤3：上传文件

进入新仓库后，你会看到"Quick setup"页面，有两种上传方式：

#### ✅ 推荐：拖拽上传（最简单）

1. 在仓库页面找到 **"uploading an existing files"** 链接并点击
   - 或者找到虚线框区域
2. 打开文件资源管理器，导航到 `d:\solo` 文件夹
3. **选中所有文件**（按 Ctrl+A 全选）
4. **拖拽** 到网页的虚线框内
5. 点击 **"Commit changes"**

#### 或者：使用Git命令

```bash
# 在本地打开命令提示符或PowerShell
cd d:\solo

# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交文件
git commit -m "Upload MTC Learning App"

# 重命名分支为main
git branch -M main

# 添加远程仓库（替换为您的实际仓库地址）
git remote add origin https://github.com/您的用户名/mtc-learning.git

# 推送文件
git push -u origin main
```

### 步骤4：启用GitHub Pages

1. 在仓库页面，点击 **"Settings"**（设置）标签
2. 滚动到页面底部的 **"GitHub Pages"** 部分
3. 配置：
   - **Source**: 点击下拉框，选择 **"Deploy from a branch"**
   - **Branch**: 点击下拉框，选择 **"main"**
   - **Folder**: 选择 **"/ (root)"**
4. 点击 **"Save"**

### 步骤5：等待部署并访问

1. 等待 **1-2分钟**，GitHub会自动构建网站
2. 在GitHub Pages部分，你会看到：
   ```
   Your site is published at https://您的用户名.github.io/mtc-learning/
   ```
3. 点击链接测试网站是否正常

---

## 📱 在手机上安装为APP

### 安卓手机（Chrome）

1. 用手机Chrome打开：`https://您的用户名.github.io/mtc-learning/`
2. 等待页面加载完成
3. 点击右上角的 **三个点（菜单）**
4. 选择 **"添加到主屏幕"** 或 **"安装应用"**
5. 点击 **"添加"**
6. 手机桌面会出现 **"MTC学习"** 图标

### 苹果手机（Safari）

1. 用手机Safari打开：`https://您的用户名.github.io/mtc-learning/`
2. 点击底部中间的 **分享按钮**（方形图标带向上箭头）
3. 向下滚动屏幕
4. 点击 **"添加到主屏幕"**
5. 点击右上角 **"添加"**
6. 手机桌面会出现 **"MTC学习"** 图标

---

## 🔧 如果遇到问题

### 问题1：网站打不开
- 确认GitHub Pages已启用（Settings → GitHub Pages）
- 等待2-3分钟后再试
- 检查仓库中是否包含 `index.html`

### 问题2：页面空白
- 清除浏览器缓存
- 强制刷新页面（Ctrl+F5）
- 检查浏览器控制台是否有错误

### 问题3：文件上传失败
- 确保文件名没有中文
- 确保文件总大小不超过25MB
- 尝试分批上传文件

---

## 🎉 恭喜！

部署成功后，您可以：
- ✅ 在任何设备的浏览器中访问您的学习APP
- ✅ 将APP添加到手机主屏幕，像原生应用一样使用
- ✅ 随时更新内容，只需重新上传文件即可

---

## 📝 如何更新内容？

如果以后想更新题目或术语：

1. 修改 `data.js` 文件中的题目和术语
2. 重新上传所有文件到GitHub
3. 等待1-2分钟自动更新

---

## ❓ 需要帮助？

如果遇到问题，可以：
1. 查看GitHub官方文档：https://docs.github.com/cn/pages
2. 搜索错误信息
3. 随时问我！

---

**祝您使用愉快！** 🎊
