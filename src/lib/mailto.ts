/** Opens the visitor's mail client. No hosted form service. */
export function serviceRequestMailto(fields: {
  name: string;
  company: string;
  contact: string;
  message: string;
}): string {
  const body = [
    `Name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Phone or email: ${fields.contact}`,
    "",
    fields.message,
  ].join("\n");
  return `mailto:thoyt70@gmail.com?subject=${encodeURIComponent("Service request")}&body=${encodeURIComponent(body)}`;
}
