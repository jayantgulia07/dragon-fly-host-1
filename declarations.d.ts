declare module 'remoteApp/services' {
  export interface ChatMessage {
    role: 'user' | 'assistant'; // identifies who sent it
    message: string;            // actual chat text
  }

  export function askQuestionAPI(
    input: string,
    history: ChatMessage[],
    sessionId: string
  ): Promise<any>;

  export function saveChat(
    sessionId: string,
    messages: ChatMessage[]
  ): Promise<void>;
}
