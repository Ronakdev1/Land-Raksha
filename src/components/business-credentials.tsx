import { contact } from "../lib/site";

export function BusinessCredentials() {
  return (
    <dl className="grid gap-5 text-sm leading-relaxed">
      <div>
        <dt className="font-semibold">Office address</dt>
        <dd className="mt-1 break-words">{contact.streetAddress}</dd>
      </div>
      <div>
        <dt className="font-semibold">Company registration</dt>
        <dd className="mt-1 break-words">{contact.companyRegistration}</dd>
      </div>
      <div>
        <dt className="font-semibold">GSTIN</dt>
        <dd className="mt-1 break-words">{contact.gstin}</dd>
      </div>
    </dl>
  );
}