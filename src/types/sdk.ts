import type { SongInfo } from './player'

/**
 * SDK基础接口
 */
export interface BaseSDK {
  /** SDK名称 */
  name: string;
  /** SDK版本 */
  version: string;
  /** 初始化SDK */
  init(config?: SDKConfig): Promise<void>;
  /** 获取播放列表 */
  getPlaylist(id: string): Promise<SongInfo[]>;
  /** 获取歌曲URL */
  getSongUrl(id: string): Promise<string>;
  /** 获取歌词 */
  getLyric(id: string): Promise<LyricInfo>;
}

/**
 * SDK配置接口
 */
export interface SDKConfig {
  /** API密钥 */
  apiKey?: string;
  /** API密钥 */
  secretKey?: string;
  /** 基础URL */
  baseUrl?: string;
  /** 请求超时时间 */
  timeout?: number;
  /** 自定义请求头 */
  headers?: Record<string, string>;
}

/**
 * 艺术家信息接口
 */
export interface ArtistInfo {
  /** 艺术家ID */
  id: string;
  /** 艺术家名称 */
  name: string;
  /** 头像图片URL */
  avatar: string;
  /** 简介 */
  description?: string;
  /** 歌曲数量 */
  songCount: number;
  /** 专辑数量 */
  albumCount: number;
}

/**
 * 歌词信息接口
 */
export interface LyricInfo {
  /** 歌词ID */
  id: string;
  /** 歌词内容 */
  content: string;
  /** 翻译歌词 */
  translation?: string;
  /** 罗马音歌词 */
  romaji?: string;
}
