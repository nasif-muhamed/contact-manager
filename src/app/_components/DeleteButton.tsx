"use client";

import { useActionState } from 'react';
import { FiTrash } from 'react-icons/fi'
import { deleteContactAction } from '../actions/contacts';

type DeleteButtonProps = {
  contactId: string;
}

const DeleteButton = ({ contactId }: DeleteButtonProps) => {
  const [state, formAction] = useActionState(deleteContactAction, null)
  const handleSubmit = (e: React.FormEvent) => {
    if (!confirm("Are you sure you want to delete this contact?")) e.preventDefault();
  };

  return (
    <form action={formAction}>
      <input type="hidden" name='id' value={contactId} />
      <button onClick={handleSubmit} type="submit" formMethod="post" className="flex items-center gap-2 py-1 px-4 border border-red-300 rounded-md hover:border-red-400 hover:bg-red-100 text-red-700 cursor-pointer">
        <FiTrash className='text-red-600' /> Delete Contact
      </button>
    </form>
  )
}

export default DeleteButton