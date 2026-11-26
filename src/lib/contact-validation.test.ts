import { describe, expect, it } from "vitest";
import { validateContact } from "./contact-validation";

describe("validateContact", () => {
  it("accepts complete valid values", () => {
    expect(
      validateContact({
        name: "Suleiman",
        email: "suleiman@example.com",
        subject: "Project inquiry",
        message: "I would like to discuss a software project.",
      }),
    ).toEqual({});
  });

  it("rejects missing fields", () => {
    expect(
      validateContact({
        name: "",
        email: "",
        subject: "",
        message: "",
      }),
    ).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      subject: expect.any(String),
      message: expect.any(String),
    });
  });

  it("rejects malformed email and short messages", () => {
    expect(
      validateContact({
        name: "Suleiman",
        email: "not-an-email",
        subject: "Hello",
        message: "Short",
      }),
    ).toMatchObject({
      email: expect.any(String),
      message: expect.any(String),
    });
  });
});
