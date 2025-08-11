# 🎵 音乐播放器 - Svelte版本

一个基于Svelte.js的现代化音乐播放器组件，采用玻璃态设计风格，提供完整的音乐播放功能。

## ✨ 特性

- 🎨 **玻璃态设计**：现代化的毛玻璃效果，视觉层次丰富
- 🎵 **完整播放控制**：播放、暂停、上一首、下一首、音量控制
- 📱 **响应式设计**：完美适配各种屏幕尺寸和设备
- 🎭 **唱片风格界面**：复古唱片机设计，独特的视觉体验
- 📜 **歌词显示**：支持滚动歌词显示，增强听歌体验
- 🎛️ **播放列表管理**：支持多播放列表切换和歌曲管理
- ⚡ **Svelte.js构建**：基于Svelte框架，性能优秀，开发体验佳
- 🎨 **Tailwind CSS**：使用原子化CSS框架，开发效率高

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 🎯 使用方式

### Svelte组件方式

```svelte
<script>
  import MusicPlayer from 'record-player/components/MusicPlayer.svelte'
  
  let song = {
    title: 'Moon',
    artist: '菅野よう子',
    url: 'https://example.com/song.mp3'
  }
  
  let lyrics = [
    "E mi et le escontina (银色的满月)",
    "O plenitas o colindia (抚摸青色的)",
    "Mi mortis sicle ha juus costro (踮)"
  ]
</script>

<MusicPlayer 
  src={song.url}
  title={song.title}
  artist={song.artist}
  {lyrics}
  theme="light"
  autoplay={false}
/>
```

### 编程方式

```javascript
import { MusicPlayer } from 'record-player'

const player = new MusicPlayer({
  autoplay: false,
  volume: 0.8,
  theme: 'dark'
})

player.addSong({
  id: '1',
  title: '歌曲名称',
  artist: '艺术家',
  duration: 180,
  url: 'https://example.com/song.mp3',
  cover: 'https://example.com/cover.jpg'
})

player.play()
```

## 🎨 界面设计

### 布局结构

- **上半部分**：唱片区域（左侧）+ 歌曲信息与歌词（右侧）
- **中间部分**：播放控制栏，包含完整的播放控制按钮和进度条
- **下半部分**：标签页 + 歌曲列表展示

### 设计特色

- **唱片风格**：左上方设计为唱片风格，包含唱片外圈、中心点和唱片臂
- **玻璃态背景**：现代化的毛玻璃效果，使用半透明背景和模糊效果
- **渐变背景**：页面背景采用粉色到蓝色的渐变，营造温馨氛围
- **响应式设计**：完美适配各种屏幕尺寸，移动端友好

## 🛠️ 技术栈

- **前端框架**：Svelte.js 4.x
- **构建工具**：Vite
- **样式框架**：Tailwind CSS
- **开发语言**：TypeScript
- **音频处理**：Web Audio API

## 📁 项目结构

```
record-player/
├── src/
│   ├── components/           # Svelte组件
│   │   └── MusicPlayer.svelte # 主播放器组件
│   ├── core/                 # 核心播放器逻辑
│   │   └── player.ts         # 播放器主类
│   ├── sdk/                  # 音乐平台SDK
│   ├── types/                # TypeScript类型定义
│   ├── App.svelte            # 主应用组件
│   └── main.ts               # 应用入口
├── examples/                 # 使用示例
├── changelog/                # 变更日志
└── README.md
```

## 🔧 配置选项

### MusicPlayer组件Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `src` | `string` | `''` | 音频文件URL |
| `title` | `string` | `'未选择歌曲'` | 歌曲标题 |
| `artist` | `string` | `'未知艺术家'` | 艺术家名称 |
| `cover` | `string` | `''` | 专辑封面URL |
| `autoplay` | `boolean` | `false` | 是否自动播放 |
| `theme` | `'light' \| 'dark'` | `'light'` | 主题模式 |
| `lyrics` | `string[]` | `[]` | 歌词数组 |

## 🎵 支持功能

- ✅ 音频播放控制（播放、暂停、停止）
- ✅ 播放列表管理
- ✅ 进度条控制
- ✅ 音量控制
- ✅ 上一首/下一首
- ✅ 歌词显示
- ✅ 主题切换
- ✅ 响应式设计

## 🌟 开发计划

- [ ] 音频可视化效果
- [ ] 歌词滚动动画
- [ ] 更多主题色彩
- [ ] 播放历史记录
- [ ] 音频格式转换
- [ ] 播放模式设置

## 📝 变更日志

详细的变更记录请查看 [changelog](./changelog/) 目录。

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 🔗 相关链接

- [Svelte.js官网](https://svelte.dev/)
- [Tailwind CSS官网](https://tailwindcss.com/)
- [Vite官网](https://vitejs.dev/) 
