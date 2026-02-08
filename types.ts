
export interface VideoMetadata {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  author: string;
  views: number;
  url: string;
}

export type DownloadFormat = 
  | 'mp4-360p' 
  | 'mp4-480p' 
  | 'mp4-720p' 
  | 'mp4-1080p' 
  | 'mp4-1440p' 
  | 'mp4-2160p' 
  | 'mp3-128kbps' 
  | 'mp3-320kbps';

export interface DownloadState {
  isDownloading: boolean;
  progress: number;
  status: string;
  error: string | null;
}
