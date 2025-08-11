<script lang="ts">
  import MusicPlayer from './components/MusicPlayer.svelte'
  import type { Playlist } from '@/types/player'

  let currentTheme: 'light' | 'dark' = 'light'
  let playlist: Playlist = [
    {
      id: '1',
      title: 'Funkoxide',
      artist: 'Avalon',
      cover: '',
      url: '/Avalon_Audio_-_Funkoxide_Main.mp3'
    },
    {
      id: '2',
      title: 'Every_Night_You_Whisper',
      artist: 'Ed_Napoli',
      cover: '',
      url: '/Ed_Napoli_-_Every_Night_You_Whisper.mp3'
    }
  ]

  function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light'
  }
</script>

<main class="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-4">
  <div class="max-w-6xl mx-auto">
    <!-- 页面标题 -->
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-gray-800 mb-2">🎵 音乐播放器</h1>
      <p class="text-lg text-gray-600">基于Svelte.js的现代化音乐播放器组件</p>
      
      <!-- 控制按钮 -->
      <div class="flex justify-center gap-4 mt-6">
        <button 
          class="px-6 py-3 bg-white/80 backdrop-blur-sm border border-white/30 rounded-xl text-gray-700 hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl"
          on:click={toggleTheme}
        >
          {currentTheme === 'light' ? '🌙' : '☀️'} 切换主题
        </button>
      </div>
    </div>

    <!-- 播放器区域 -->
    <div class="mb-12">
      <MusicPlayer
        theme={currentTheme}
        autoplay={false}
        {playlist}
      />
    </div>
  </div>
</main> 
