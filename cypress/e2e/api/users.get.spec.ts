/// <reference types="cypress" />

import { UsersService } from "../../../src/api/usersService";
import type { User } from "../../../src/models/user";

describe("GET /users/:id", () => {
  const usersService = new UsersService();

  it("should run data-driven GET user tests from fixture", () => {
    cy.fixture("api/users-get.json").then((data) => {
      const testCases = data.testCases as Array<{
        title: string;
        userId: number;
        expectedStatus: number;
        expected: { id: number; emailContains: string };
      }>;

      testCases.forEach((tc) => {
        cy.log(`Running: ${tc.title}`);

        usersService.getUserById(tc.userId).then((res) => {
          expect(res.status).to.eq(tc.expectedStatus);

          const user = res.body as User;
          expect(user.id).to.eq(tc.expected.id);
          expect(user.email).to.include(tc.expected.emailContains);
          expect(user).to.have.property("name");
          expect(user).to.have.nested.property("address.city");
          expect(user).to.have.nested.property("company.name");
        });
      });
    });
  });
});
