import { BaseSDKImpl } from './base'
import type { 
  BaseSDK, 
  LyricInfo, 
} from '@/types/sdk'
import { AudioFormat, type SongInfo } from '@/types/player'


/**
 * 网易云音乐SDK接口
 */
export interface NeteaseSDK extends BaseSDK {

}

/**
 * 网易云音乐SDK实现
 */
export class NeteaseSDKImpl extends BaseSDKImpl implements NeteaseSDK {
  private baseUrl = 'https://music.163.com/api'

  constructor() {
    super('NeteaseMusic', '1.0.0')
  }

  /**
   * 获取播放列表
   */
  async getPlaylist(id: string): Promise<SongInfo[]> {
    const url = `${this.baseUrl}/playlist/detail`
    const params = new URLSearchParams({ id })

    try {
      const response = await this.request<any>(`${url}?${params}`)
      
      if (response.code === 200) {
        return response.playlist.tracks.map((track: any) => this.formatSongInfo(track))
      } else {
        throw new Error('获取播放列表失败')
      }
    } catch (error) {
      throw new Error(`获取播放列表失败: ${error}`)
    }
  }

  /**
   * 获取歌曲URL
   */
  async getSongUrl(id: string): Promise<string> {
    const url = `${this.baseUrl}/song/enhance/player/url`
    const params = new URLSearchParams({ ids: id, br: '320000' })

    try {
      const response = await this.request<any>(`${url}?${params}`)
      
      if (response.code === 200 && response.data?.length > 0) {
        const songUrl = response.data[0].url
        if (songUrl) {
          return songUrl
        } else {
          throw new Error('歌曲URL不可用')
        }
      } else {
        throw new Error('获取歌曲URL失败')
      }
    } catch (error) {
      throw new Error(`获取歌曲URL失败: ${error}`)
    }
  }

  /**
   * 获取歌词
   */
  async getLyric(id: string): Promise<LyricInfo> {
    const url = `${this.baseUrl}/song/lyric`
    const params = new URLSearchParams({ id })

    try {
      const response = await this.request<any>(`${url}?${params}`)
      
      if (response.code === 200) {
        return {
          id,
          content: response.lrc?.lyric || '',
          translation: response.tlyric?.lyric || '',
          romaji: response.romalrc?.lyric || ''
        }
      } else {
        throw new Error('获取歌词失败')
      }
    } catch (error) {
      throw new Error(`获取歌词失败: ${error}`)
    }
  }

  /**
   * 重写格式化歌曲信息方法
   */
  protected formatSongInfo(rawData: any): SongInfo {
    return {
      id: rawData.id?.toString() || '',
      title: rawData.name || '',
      artist: rawData.ar?.map((artist: any) => artist.name).join(', ') || '',
      album: rawData.al?.name || '',
      duration: Math.floor((rawData.dt || 0) / 1000),
      url: '', // 需要通过getSongUrl获取
      cover: rawData.al?.picUrl || '',
      format: AudioFormat.MP3,
      metadata: rawData
    }
  }
} 
