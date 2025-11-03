export enum ChatMode {
  CHAT = 'CHAT',
  DESIGN = 'DESIGN',
  WEBSITE = 'WEBSITE',
}

export type MessageAuthor = 'user' | 'ai';

export interface ChatMessage {
  id: string;
  author: MessageAuthor;
  content: string;
  mode: ChatMode;
  attachment?: {
    name: string;
    type: string; // mime type
    data: string; // data URL
  };
}
