// 核心播放器
export { MusicPlayer } from '@/core/player'

// Web Components
export { MusicPlayerElement } from '@/components/music-player'

// 类型定义
export type {
  PlayerState,
  PlayMode,
  AudioFormat,
  SongInfo,
  Playlist,
  PlayerConfig,
  PlayerEvents,
  PlayerStateData
} from '@/types/player'

export type {
  BaseSDK,
  SDKConfig,
  SearchOptions,
  SearchResult,
  AlbumInfo,
  ArtistInfo,
  PlaylistInfo,
  LyricInfo,
  UserInfo
} from '@/types/sdk'

// 默认导出播放器类
import { MusicPlayer } from '@/core/player'
export default MusicPlayer 
