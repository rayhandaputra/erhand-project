export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: unknown;
  status: number;
}

class APIBuilder {
  private method: string = "GET";
  private service: string = "";
  private path: string = "";
  private payload: unknown = null;
  private session: { token?: string } | null = null;

  constructor(session: { token?: string } | null) {
    this.session = session;
  }

  Endpoint(method: string, service: string, path: string) {
    this.method = method.toUpperCase();
    this.service = service;
    this.path = path;
    return this;
  }

  Data(payload: unknown) {
    this.payload = payload;
    return this;
  }

  async Result<T = unknown>(): Promise<ApiResponse<T>> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "Accept": "application/json",
    };

    if (this.session?.token) {
      headers["Authorization"] = `Bearer ${this.session.token}`;
    }

    const url = this.path; 

    try {
      const response = await fetch(url, {
        method: this.method,
        headers,
        body: this.payload && this.method !== "GET" ? JSON.stringify(this.payload) : undefined,
      });

      let responseData: unknown;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      return {
        success: response.ok,
        data: response.ok ? responseData as T : undefined,
        message: !response.ok ? ((responseData as Record<string, unknown>)?.message as string || response.statusText) : undefined,
        error: !response.ok ? responseData : undefined,
        status: response.status,
      };
    } catch (error: unknown) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Network request failed",
        error,
        status: 500,
      };
    }
  }
}

export const APIProvider = (session: { token?: string } | null) => new APIBuilder(session);
