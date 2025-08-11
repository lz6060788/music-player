/**
 * 播放器状态枚举
 */
export enum PlayerState {
  /** 未初始化 */
  UNINITIALIZED = 'uninitialized',
  /** 已加载 */
  LOADED = 'loaded',
  /** 播放中 */
  PLAYING = 'playing',
  /** 暂停 */
  PAUSED = 'paused',
  /** 停止 */
  STOPPED = 'stopped',
  /** 加载中 */
  LOADING = 'loading',
  /** 错误 */
  ERROR = 'error'
}

/**
 * 播放模式枚举
 */
export enum PlayMode {
  /** 顺序播放 */
  SEQUENCE = 'sequence',
  /** 单曲循环 */
  LOOP = 'loop',
  /** 随机播放 */
  RANDOM = 'random'
}

/**
 * 音频格式枚举
 */
export enum AudioFormat {
  MP3 = 'mp3',
  WAV = 'wav',
  FLAC = 'flac',
  AAC = 'aac',
  OGG = 'ogg'
}

/**
 * 歌曲信息接口
 */
export interface SongInfo {
  /** 歌曲ID */
  id: string;
  /** 歌曲标题 */
  title: string;
  /** 艺术家 */
  artist: string;
  /** 专辑 */
  album?: string;
  /** 时长（秒） */
  duration?: number;
  /** 音频URL */
  url: string;
  /** 封面图片URL */
  cover?: string;
  /** 音频格式 */
  format?: AudioFormat;
  /** 额外信息 */
  metadata?: Record<string, any>;
}

/**
 * 播放列表接口
 */
export type Playlist = SongInfo[]

/**
 * 播放器配置接口
 */
export interface PlayerConfig {
  /** 是否自动播放 */
  autoplay?: boolean;
  /** 初始音量 (0-1) */
  volume?: number;
  /** 播放模式 */
  playMode?: PlayMode;
  /** 是否循环播放 */
  loop?: boolean;
  /** 是否显示控制栏 */
  showControls?: boolean;
  /** 主题 */
  theme?: 'light' | 'dark' | 'auto';
  /** 自定义样式类 */
  className?: string;
}

/**
 * 播放器事件接口
 */
export interface PlayerEvents {
  /** 播放状态改变 */
  onStateChange?: (state: PlayerState) => void;
  /** 播放进度更新 */
  onProgress?: (currentTime: number, duration: number) => void;
  /** 歌曲切换 */
  onSongChange?: (song: SongInfo, index: number) => void;
  /** 播放列表改变 */
  onPlaylistChange?: (playlist: Playlist) => void;
  /** 错误事件 */
  onError?: (error: Error) => void;
  /** 音量改变 */
  onVolumeChange?: (volume: number) => void;
}

/**
 * 播放器状态接口
 */
export interface PlayerStateData {
  /** 当前状态 */
  state: PlayerState;
  currentIndex: number;
  /** 当前播放的歌曲 */
  currentSong?: SongInfo;
  /** 当前播放时间 */
  currentTime: number;
  /** 总时长 */
  duration: number;
  /** 音量 */
  volume: number;
  /** 是否静音 */
  muted: boolean;
  /** 播放模式 */
  playMode: PlayMode;
  /** 播放列表 */
  playlist?: Playlist;
} 
