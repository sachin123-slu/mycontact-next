import { updateContactAction } from "@/app/actions/contact";
import { getContactsById } from "@/app/api/contacts";
import ContactForm from "@/app/_components/ContactForm";
import { use } from "react";

export default  function dynamicRoutingPage({params}) {
  const {id}= use(params);
  const contact= use(getContactsById(id));
  console.log("The contact to edit:",contact)
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Edit  Contact</h1>
      <ContactForm action={updateContactAction} contact={contact} />
    </div>
  );
}
