import React from 'react'
import { ContactType } from '../_types/contact'
import Link from 'next/link'
import { FiEdit } from 'react-icons/fi'
import DeleteButton from './DeleteButton'

type ContactListProps = {
  contacts: ContactType[]
}

const ContactList = ({ contacts }: ContactListProps) => {
  return (
    <div className='flex flex-wrap gap-4'>
      {contacts.map((contact) => (
        <div key={contact.id} className='p-4 border rounded-md'>
          <h2 className='font-semibold'>{contact.name}</h2>
          <p>{contact.email}</p>
          <div className='flex items-center self-center gap-3 mt-2'>
            <Link className='flex items-center gap-2 py-1 px-4 border border-blue-300 rounded-md hover:border-blue-400 hover:bg-blue-100 text-blue-700 cursor-pointer' href={`/contact/edit/${contact.id}`}> <FiEdit className='text-blue-600'/> Edit</Link>
            <DeleteButton contactId={contact.id} /> 
          </div>
        </div>
      ))}
    </div>
  )
}

export default ContactList