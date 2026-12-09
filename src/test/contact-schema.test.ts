import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
const valid = {
  name: "Тест",
  company: "Компания",
  position: "",
  phone: "+998 90 370-65-95",
  email: "test@example.com",
  interest: "it-infrastructure",
  message: "Запрос на проектирование IT-инфраструктуры",
  request_key: "43c28f18-178f-4f78-9a5f-f33e7aac2f38",
  website: "",
};
describe("Contact request validation", () => {
  it("accepts a completed inquiry", () =>
    expect(contactSchema.safeParse(valid).success).toBe(true));
  it("requires a name", () =>
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(false));
  it("requires a company", () =>
    expect(contactSchema.safeParse({ ...valid, company: "" }).success).toBe(false));
  it("requires a phone", () =>
    expect(contactSchema.safeParse({ ...valid, phone: "" }).success).toBe(false));
  it("requires a valid email", () =>
    expect(contactSchema.safeParse({ ...valid, email: "bad" }).success).toBe(false));
  it("requires a solution direction", () =>
    expect(contactSchema.safeParse({ ...valid, interest: "" }).success).toBe(false));
  it("requires a message", () =>
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false));
  it("rejects bot-filled hidden field", () =>
    expect(contactSchema.safeParse({ ...valid, website: "https://spam.example" }).success).toBe(
      false,
    ));
});
