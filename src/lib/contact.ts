// The form and the API route check the same things, so the rules live in one place.
export const contactLimits = {
  nameMax: 100,
  emailMax: 200,
  messageMin: 10,
  messageMax: 2000,
} as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactData = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export function validateContact(data: ContactData): ContactErrors {
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = "Enter your name.";
  else if (name.length > contactLimits.nameMax) errors.name = "Keep your name to 100 characters or fewer.";

  if (!email) errors.email = "Enter your email address.";
  else if (!emailPattern.test(email) || email.length > contactLimits.emailMax)
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!message) errors.message = "Write a message.";
  else if (message.length < contactLimits.messageMin) errors.message = "Write at least 10 characters.";
  else if (message.length > contactLimits.messageMax) errors.message = "Keep your message to 2,000 characters or fewer.";

  return errors;
}
