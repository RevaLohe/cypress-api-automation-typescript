import { ApiClient } from "./apiClient";
import { getBaseUrl } from "../config/env";
import type { User } from "../models/user";

export class UsersService {
  private client = new ApiClient();

  getUserById(userId: number): Cypress.Chainable<Cypress.Response<User>> {
    return this.client.request<User>({
      method: "GET",
      url: `${getBaseUrl()}/users/${userId}`,
      headers: {
        Accept: "application/json",
      },
    });
  }

  getAllUsers(): Cypress.Chainable<Cypress.Response<User[]>> {
    return this.client.request<User[]>({
      method: "GET",
      url: `${getBaseUrl()}/users`,
      headers: {
        Accept: "application/json",
      },
    });
  }
}
