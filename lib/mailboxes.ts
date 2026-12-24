export const mailboxes = {
  info: "info@bioanalytix.io",
  contact: "contact@bioanalytix.io",
  support: "support@bioanalytix.io",
  careers: "careers@bioanalytix.io",
  partnerships: "partnerships@bioanalytix.io",
} as const;

export const formMailboxes = {
  contact: mailboxes.info,
  careers: mailboxes.careers,
  collaboration: mailboxes.partnerships,
  beta: mailboxes.info,
} as const;
