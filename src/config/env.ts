export type EnvName = "dev" | "sit" | "prod";

const BASE_URLS: Record<EnvName, string> = {
  dev: "https://jsonplaceholder.typicode.com",
  sit: "https://jsonplaceholder.typicode.com",
  prod: "https://jsonplaceholder.typicode.com",
};

export function getBaseUrl(): string {
  const env = (Cypress.env("env") as EnvName) || "dev";
  return BASE_URLS[env];
}