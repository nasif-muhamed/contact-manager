"use client";

import React, { useActionState, useEffect } from 'react'
import { createContactAction, updateContactAction } from '../actions/contacts'
import { ContactType } from '../_types/contact';
import { useRouter } from 'next/navigation';

type ContactFormProps = {
  formType: 'create' | 'edit';
  contact: ContactType | null;
}

const ContactForm = ({ formType, contact }: ContactFormProps) => {
  const router = useRouter();
  const action = formType === 'create'
    ? createContactAction
    : updateContactAction;

  const [state, formAction] = useActionState(action, null);

  useEffect(() => {
    if (state && "success" in state) {
      console.log('Form submitted successfully');
      router.push('/contact');
    }
  }, [state, router]);
  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name='id' value={contact?.id} />
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          defaultValue={contact?.name || ""}
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          defaultValue={contact?.email || ""}
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md"
      >
        {formType === 'create' ? 'Create Contact' : 'Update Contact'}
      </button>
    </form>
  )
}

export default ContactForm