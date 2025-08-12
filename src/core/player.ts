import { 
  PlayerState, 
  PlayMode,
  type SongInfo, 
  type Playlist, 
  type PlayerConfig, 
  type PlayerEvents, 
  type PlayerStateData 
} from '@/types/player'

/**
 * 音乐播放器核心类
 */
export class MusicPlayer {
  private audio: HTMLAudioElement
  private state: PlayerState = PlayerState.UNINITIALIZED
  private currentIndex: number = 0
  private currentSong?: SongInfo
  private currentTime: number = 0
  private duration: number = 0
  private volume: number = 1
  private muted: boolean = false
  private playMode: PlayMode = PlayMode.SEQUENCE
  private playlist?: Playlist
  private events: PlayerEvents = {}
  private config: PlayerConfig

  constructor(config: PlayerConfig = {}) {
    this.config = {
      autoplay: false,
      volume: 1,
      playMode: PlayMode.SEQUENCE,
      loop: false,
      showControls: true,
      theme: 'light',
      ...config
    }

    this.audio = new Audio()
    this.volume = this.config.volume || 1
    this.playMode = this.config.playMode || PlayMode.SEQUENCE

    this.initAudio()
  }

  /**
   * 初始化音频元素
   */
  private initAudio(): void {
    this.audio.volume = this.volume
    this.audio.loop = this.config.loop || false

    // 监听音频事件
    this.audio.addEventListener('loadstart', () => {
      // 只有在非播放状态下才设置为LOADING
      if (this.state !== PlayerState.PLAYING) {
        this.setState(PlayerState.LOADING)
      }
    })

    this.audio.addEventListener('canplay', () => {
      // 只有在LOADING状态下才设置为LOADED
      if (this.state === PlayerState.LOADING) {
        this.setState(PlayerState.LOADED)
      }
      this.duration = this.audio.duration
      this.events.onProgress?.(this.currentTime, this.duration)
    })

    this.audio.addEventListener('play', () => {
      // 只有在LOADED或PAUSED状态下才设置为PLAYING
      if (this.state === PlayerState.LOADED || this.state === PlayerState.PAUSED) {
        this.setState(PlayerState.PLAYING)
      }
    })

    this.audio.addEventListener('pause', () => {
      // 只有在PLAYING状态下才设置为PAUSED
      if (this.state === PlayerState.PLAYING) {
        this.setState(PlayerState.PAUSED)
      }
    })

    this.audio.addEventListener('ended', () => {
      this.handleSongEnd()
    })

    this.audio.addEventListener('timeupdate', () => {
      this.currentTime = this.audio.currentTime
      this.events.onProgress?.(this.currentTime, this.duration)
    })

    this.audio.addEventListener('error', (e) => {
      this.setState(PlayerState.ERROR)
      this.events.onError?.(new Error('音频播放错误'))
    })

    this.audio.addEventListener('volumechange', () => {
      this.volume = this.audio.volume
      this.muted = this.audio.muted
      this.events.onVolumeChange?.(this.volume)
    })
  }

  /**
   * 设置播放器状态
   */
  private setState(state: PlayerState): void {
    this.state = state
    this.events.onStateChange?.(state)
  }

  /**
   * 处理歌曲播放结束
   */
  private handleSongEnd(): void {
    if (this.playlist && this.playlist.length > 0) {
      switch (this.playMode) {
        case PlayMode.LOOP:
          // 单曲循环，重新播放当前歌曲
          this.play()
          break
        case PlayMode.RANDOM:
          // 随机播放
          const randomIndex = Math.floor(Math.random() * this.playlist.length)
          this.play(randomIndex)
          break
        case PlayMode.SEQUENCE:
        default:
          // 顺序播放
          const nextIndex = this.currentIndex + 1
          if (nextIndex < this.playlist.length) {
            this.play(nextIndex)
          } else {
            // 播放列表结束
            this.setState(PlayerState.STOPPED)
          }
          break
      }
    }
  }

  /**
   * 播放歌曲
   */
  play(index?: number): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        if (typeof index === 'number' && this.playlist) {
          // 播放指定索引的歌曲
          this.currentIndex = index
          const song = this.playlist[index]
          this.loadSong(song)

          // 等待音频加载完成后再播放
          this.waitForAudioReady().then(() => {
            this.audio.play().then(resolve).catch(reject)
          }).catch(reject)
        } else if (this.currentSong) {
          // 播放当前歌曲
          this.audio.play().then(resolve).catch(reject)
        } else {
          reject(new Error('没有可播放的歌曲'))
        }
      } catch (error) {
        reject(error)
      }
    })
  }

  /**
   * 等待音频准备就绪
   */
  private waitForAudioReady(): Promise<void> {
    return new Promise((resolve, reject) => {
      // 如果音频已经可以播放，直接解析
      if (this.audio.readyState >= 2) { // HAVE_CURRENT_DATA
        resolve()
        return
      }

      // 监听音频加载完成事件
      const onCanPlay = () => {
        this.audio.removeEventListener('canplay', onCanPlay)
        this.audio.removeEventListener('error', onError)
        resolve()
      }

      const onError = (e: Event) => {
        this.audio.removeEventListener('canplay', onCanPlay)
        this.audio.removeEventListener('error', onError)
        reject(new Error('音频加载失败'))
      }

      this.audio.addEventListener('canplay', onCanPlay)
      this.audio.addEventListener('error', onError)

      // 设置超时，避免无限等待
      setTimeout(() => {
        this.audio.removeEventListener('canplay', onCanPlay)
        this.audio.removeEventListener('error', onError)
        reject(new Error('音频加载超时'))
      }, 30000) // 30秒超时
    })
  }

  /**
   * 加载歌曲
   */
  private loadSong(song: SongInfo): void {
    this.currentSong = song
    this.audio.src = song.url
    this.audio.load()
    this.events.onSongChange?.(song, this?.currentIndex || 0)
  }

  /**
   * 暂停播放
   */
  pause(): void {
    this.audio.pause()
  }

  /**
   * 停止播放
   */
  stop(): void {
    this.audio.pause()
    this.audio.currentTime = 0
    this.currentTime = 0
    this.setState(PlayerState.STOPPED)
  }

  /**
   * 跳转到指定时间
   */
  seek(time: number): void {
    if (time >= 0 && time <= this.duration) {
      this.audio.currentTime = time
      this.currentTime = time
    }
  }

  /**
   * 设置音量
   */
  setVolume(volume: number): void {
    if (volume >= 0 && volume <= 1) {
      this.audio.volume = volume
      this.volume = volume
    }
  }

  /**
   * 静音/取消静音
   */
  toggleMute(): void {
    this.audio.muted = !this.audio.muted
    this.muted = this.audio.muted
  }

  /**
   * 设置播放模式
   */
  setPlayMode(mode: PlayMode): void {
    this.playMode = mode
  }

  /**
   * 设置播放列表
   */
  setPlaylist(playlist: Playlist): void {
    this.playlist = playlist
    this.events.onPlaylistChange?.(playlist)
  }

  /**
   * 获取播放器状态
   */
  getState(): PlayerStateData {
    return {
      state: this.state,
      currentIndex: this.currentIndex,
      currentSong: this.currentSong,
      currentTime: this.currentTime,
      duration: this.duration,
      volume: this.volume,
      muted: this.muted,
      playMode: this.playMode,
      playlist: this.playlist
    }
  }

  /**
   * 绑定事件
   */
  on<K extends keyof PlayerEvents>(event: K, callback: PlayerEvents[K]): void {
    if (callback) {
      this.events[event] = callback
    }
  }

  /**
   * 解绑事件
   */
  off<K extends keyof PlayerEvents>(event: K): void {
    delete this.events[event]
  }

  /**
   * 销毁播放器
   */
  destroy(): void {
    this.stop()
    this.audio.remove()
    this.events = {}
  }
}
