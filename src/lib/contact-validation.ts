export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateContact(values: ContactValues) {
  const errors: Partial<Record<keyof ContactValues, string>> = {};

  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Enter a subject.";
  if (!values.message.trim()) {
    errors.message = "Enter a message.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Write at least 20 characters.";
  }

  return errors;
}
