import { request, APIRequestContext } from "@playwright/test";

let api: APIRequestContext;

export async function createApiClient() {
  if (!api) {
    api = await request.newContext({
      baseURL: "http://localhost:3000/api",
      extraHTTPHeaders: {
        "Content-Type": "application/json",
      }
    });
  }
  return api;
}
