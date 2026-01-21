export class ApiClient {
  request<T>(options: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<T>> {
    return cy.request<T>({
      failOnStatusCode: false, // keep false so tests can assert errors too
      ...options,
    });
  }
}