# MTC学习助手 - 手机APP封装指南

## 📱 方案一：PWA（最简单，无需安装工具）

### 什么是PWA？
PWA（Progressive Web App）是一种可以像原生APP一样使用的网页应用，支持：
- 添加到手机主屏幕
- 全屏运行
- 离线使用
- 看起来和原生APP一样

### 如何在手机上安装PWA？

#### 安卓（Chrome浏览器）：
1. 在手机Chrome浏览器中打开 `index.html`（需要先部署到服务器）
2. 点击浏览器菜单（三个点）
3. 选择「添加到主屏幕」或「安装应用」
4. 确认添加

#### iOS（Safari浏览器）：
1. 在手机Safari浏览器中打开 `index.html`
2. 点击分享按钮（底部中间的正方形带箭头图标）
3. 选择「添加到主屏幕」
4. 点击「添加」

---

## 🚀 方案二：使用Capacitor打包成原生APP（推荐）

### 前提条件
需要安装：
- Node.js（需要先安装）
- npm或yarn

### 安装步骤

```bash
# 1. 在项目目录初始化npm
npm init -y

# 2. 安装Capacitor
npm install @capacitor/core @capacitor/cli

# 3. 初始化Capacitor
npx cap init "MTC学习助手" com.mtc.learning

# 4. 添加安卓平台
npm install @capacitor/android
npx cap add android

# 5. 复制文件到安卓项目
npx cap sync

# 6. 打开Android Studio构建APK
npx cap open android
```

### 使用Android Studio打包APK
1. 打开Android Studio后，等待项目同步完成
2. 点击菜单 `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
3. 等待构建完成，APK文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 📂 当前项目文件

```
d:\solo\
├── index.html          # 主页面
├── app.js             # 应用逻辑
├── data.js            # 数据文件
├── manifest.json      # PWA配置
├── sw.js              # 服务工作者
└── APP_GUIDE.md       # 本说明文件
```

---

## 🎯 快速体验

### 最简单的方式（推荐先试这个）
1. 将整个 `d:\solo` 文件夹部署到任何静态网站托管服务（如 GitHub Pages、Netlify、Vercel等）
2. 在手机浏览器中访问该网址
3. 按照上述PWA方式安装到主屏幕

### 本地预览
1. 如果有Python：`python -m http.server 8000`
2. 如果有Node.js（安装http-server）：`npx http-server`
3. 在浏览器中打开 `http://localhost:8000`

---

## 📝 注意事项

1. **PWA需要HTTPS** - 除了localhost开发环境外，PWA必须在HTTPS环境下工作
2. **数据存储** - 所有数据保存在浏览器本地存储中，清理浏览器数据会丢失
3. **语音功能** - 依赖浏览器的Web Speech API，现代浏览器都支持

---

## 🔄 如何更新题目和术语？

直接编辑 [data.js](file:///d:/solo/data.js) 文件即可：

```javascript
const initialQuestions = [
  // 添加或修改题目
];

const initialTerms = [
  // 添加或修改术语
];
```
