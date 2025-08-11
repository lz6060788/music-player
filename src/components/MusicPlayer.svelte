<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import { MusicPlayer } from '@/core/player'
  import { type PlayerConfig, type SongInfo, PlayerState, type Playlist } from '@/types/player'

  // Props
  export let playlist: Playlist = []
  export let autoplay: boolean = false
  export let theme: 'light' | 'dark' = 'light'
  // 组件状态
  let player: MusicPlayer
  let currentState: PlayerState = PlayerState.STOPPED
  let currentTime: number = 0
  let duration: number = 0
  let volume: number = 1
  let currentSong: SongInfo | null = null
  let isPlaying: boolean = false
  let title: string = '未选择歌曲'
  let artist: string = '未知艺术家'
  let cover: string = ''
  let lyrics: string[] = []

  // 初始化播放器
  onMount(() => {
    player = new MusicPlayer()
    
    // 绑定事件监听器
    player.on('onStateChange', (state) => {
      console.log('stateChange', state)
      currentState = state
      isPlaying = state === 'playing'
    })

    player.on('onProgress', (time, dur) => {
      currentTime = time
      duration = dur
    })

    player.on('onSongChange', (song) => {
      currentSong = song
      title = song.title
      artist = song.artist
      cover = song.cover || ''
    })

    // 如果有初始歌曲，添加到播放器
    player.setPlaylist(playlist)
    if (playlist.length) {
      if (autoplay) {
        player.play(0)
      }
    }
  })

  onDestroy(() => {
    if (player) {
      player.destroy()
    }
  })

  // 播放控制方法
  function togglePlay() {
    if (isPlaying) {
      player.pause()
    } else {
      player.play()
    }
  }

  function playPrevious() {
    const state = player.getState()
    if (state.playlist && state.currentIndex > 0) {
      player.play(state.currentIndex - 1)
    }
  }

  function playNext() {
    const state = player.getState()
    if (state.playlist && state.currentIndex < state.playlist.length - 1) {
      player.play(state.currentIndex + 1)
    }
  }

  function seek(event: MouseEvent) {
    const progressBar = event.currentTarget as HTMLElement
    const rect = progressBar.getBoundingClientRect()
    const clickX = event.clientX - rect.left
    const percentage = clickX / rect.width
    player.seek(percentage * duration)
  }

  function setVolume(event: Event) {
    const target = event.target as HTMLInputElement
    volume = target.valueAsNumber / 100
    player.setVolume(volume)
  }

  function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  function setSong(song: number) {
    player.play(song)
  }

  // function getPlayer(): MusicPlayer {
  //   return player
  // }
</script>

<div class="w-full max-w-4xl mx-auto p-6">
  <!-- 主播放器容器 - 玻璃态背景 -->
  <div class="backdrop-blur-md bg-white/20 bg-opacity-20 rounded-3xl border border-white/30 shadow-2xl overflow-hidden">
    
    <!-- 上半部分：唱片区域和歌曲信息 -->
    <div class="flex p-8 gap-8">
      
      <!-- 左侧：唱片风格区域 -->
      <div class="flex-shrink-0">
        <div class="relative">
          <!-- 唱片外圈 -->
          <div class="w-48 h-48 rounded-full bg-black border-8 border-gray-800 flex items-center justify-center relative">
            <!-- 唱片中心 -->
            <div class="w-16 h-16 rounded-full bg-white border-2 border-gray-300"></div>
            <!-- 唱片臂 -->
            <div class="absolute -top-2 -left-4 w-24 h-1 bg-gray-600 transform -rotate-45 origin-left"></div>
          </div>
          
          <!-- 封面图片占位符 -->
          {#if cover}
            <img 
              src={cover} 
              alt="专辑封面" 
              class="absolute inset-4 w-40 h-40 rounded-full object-cover"
            />
          {:else}
            <div class="absolute inset-4 w-40 h-40 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
              <span class="text-gray-500 text-sm">封面</span>
            </div>
          {/if}
        </div>
      </div>

      <!-- 右侧：歌曲信息和歌词 -->
      <div class="flex-1 flex flex-col justify-between">
        <!-- 歌曲基本信息 -->
        <div class="mb-6">
          <h1 class="text-4xl font-bold text-gray-800 mb-2">{title}</h1>
          <p class="text-xl text-gray-600">{artist}</p>
        </div>

        <!-- 滚动歌词区域 -->
        <div class="flex-1 overflow-hidden">
          <div class="space-y-2 text-right">
            {#each lyrics as line, index}
              <p class="text-sm text-pink-400/70 leading-relaxed" style="opacity: {index === 0 ? 1 : 0.7}">
                {line}
              </p>
            {/each}
          </div>
        </div>
      </div>
    </div>

    <!-- 中间：播放控制栏 -->
    <div class="px-8 pb-6">
      <!-- 播放控制按钮 -->
      <div class="flex items-center justify-center gap-6 mb-4">
        <!-- 随机播放 -->
        <button class="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
          </svg>
        </button>

        <!-- 上一首 -->
        <button 
          class="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          on:click={playPrevious}
        >
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"></path>
          </svg>
        </button>

        <!-- 播放/暂停 -->
        <button 
          class="w-16 h-16 rounded-full bg-pink-500 hover:bg-pink-600 flex items-center justify-center transition-colors shadow-lg"
          on:click={togglePlay}
        >
          {#if isPlaying}
            <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          {:else}
            <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          {/if}
        </button>

        <!-- 下一首 -->
        <button 
          class="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          on:click={playNext}
        >
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path>
          </svg>
        </button>

        <!-- 音量控制 -->
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
          <input 
            type="range" 
            class="w-20 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            min="0" 
            max="100" 
            value={volume * 100}
            on:input={setVolume}
          />
        </div>
      </div>

      <!-- 进度条 -->
      <div class="flex items-center gap-4">
        <div class="flex-1">
          <div 
            class="w-full h-1 bg-gray-200 rounded-full cursor-pointer relative"
            on:click={seek}
          >
            <div 
              class="h-full bg-pink-500 rounded-full transition-all duration-100"
              style="width: {duration > 0 ? (currentTime / duration) * 100 : 0}%"
            ></div>
          </div>
        </div>
        <span class="text-sm text-gray-600 font-mono">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
    </div>

    <!-- 下半部分：歌曲列表 -->
    <div class="px-8 pb-8">

      <!-- 歌曲列表 -->
      <div class="space-y-2">
        {#each playlist as song, index}
          <div 
            class="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors {index === 0 ? 'bg-pink-100 text-pink-700' : 'hover:bg-gray-50'}"
            on:click={() => setSong(index)}
          >
            <div class="flex items-center gap-3">
              {#if index === 0}
                <div class="w-4 h-4 text-pink-500">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              {:else}
                <span class="w-4 h-4 text-center text-sm text-gray-400">{song.id}</span>
              {/if}
              <span class="font-medium">{song.title}</span>
            </div>
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-500">{song.artist}</span>
              {#if index === 0}
                <span class="text-sm text-pink-500 font-mono">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  /* 自定义滑块样式 */
  .slider::-webkit-slider-thumb {
    appearance: none;
    width: 16px;
    height: 16px;
    background: #ec4899;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .slider::-webkit-slider-thumb:hover {
    background: #be185d;
    transform: scale(1.1);
  }

  .slider::-moz-range-thumb {
    width: 16px;
    height: 16px;
    background: #ec4899;
    border-radius: 50%;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
  }

  .slider::-moz-range-thumb:hover {
    background: #be185d;
    transform: scale(1.1);
  }
</style> 
