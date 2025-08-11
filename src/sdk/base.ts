import type { 
  BaseSDK, 
  SDKConfig, 
  LyricInfo 
} from '@/types/sdk'
import type { SongInfo } from '@/types/player'

/**
 * 基础SDK实现
 */
export abstract class BaseSDKImpl implements BaseSDK {
  public name: string
  public version: string
  protected config: SDKConfig = {}

  constructor(name: string, version: string) {
    this.name = name
    this.version = version
  }

  /**
   * 初始化SDK
   */
  async init(config?: SDKConfig): Promise<void> {
    this.config = { ...this.config, ...config }
  }

  /**
   * 获取播放列表
   */
  abstract getPlaylist(id?: string): Promise<SongInfo[]>

  /**
   * 获取歌曲URL
   */
  abstract getSongUrl(id: string): Promise<string>

  /**
   * 获取歌词
   */
  abstract getLyric(id: string): Promise<LyricInfo>

  /**
   * 发送HTTP请求
   */
  protected async request<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...this.config.headers,
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  /**
   * 格式化歌曲信息
   */
  protected formatSongInfo(rawData: any): SongInfo {
    return {
      id: rawData.id || rawData.songId || '',
      title: rawData.title || rawData.name || '',
      artist: rawData.artist || rawData.artistName || '',
      album: rawData.album || rawData.albumName,
      duration: rawData.duration || 0,
      url: rawData.url || rawData.audioUrl || '',
      cover: rawData.cover || rawData.coverUrl || rawData.picUrl,
      format: rawData.format || 'mp3',
      metadata: rawData
    }
  }
} 
 