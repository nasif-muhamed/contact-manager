import { getContactById } from '@/api/contacts';
import ContactForm from '@/app/_components/ContactForm';

const EditContactPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  console.log('Editing contact with ID:', id);
  const contact = await getContactById(id);
  console.log('contact get by Id:', contact);

  return (
    <div className="max-width-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Edit Contact</h1>
      <ContactForm formType="edit" contact={contact} />
    </div>
  );
};

export default EditContactPage;
