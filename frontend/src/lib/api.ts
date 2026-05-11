export interface Citation {
  title: string;
  page?: number | null;
  institution?: string | null;
  snippet?: string | null;
}

interface BackendChatResponse {
  answer: string;
  sources?: Citation[];
}

export interface ChatApiResponse {
  answer: string;
  citations: Citation[];
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export async function sendChatMessage(
  message: string,
  chatId?: string | null
): Promise<ChatApiResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      chat_id: chatId,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to send message');
  }

  const data: BackendChatResponse = await response.json();

  return {
    answer: data.answer,
    citations: data.sources ?? [],
  };
}