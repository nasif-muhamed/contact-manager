import React from 'react'
import { getSessionCookie } from '../_lib/session'
import { getContacts } from '@/api/contacts'
import ContactList from '../_components/ContactList'
import Link from 'next/link'

const ContactPage = async () => {
  const user = await getSessionCookie()
  console.log('user', user)

  if (!user) {
    return (
      <div>
        please{" "}
        <a href="/login" className="text-blue-500 underline">
          login
        </a>{" "}
        to view contact.
      </div>
    )
  }

  const contacts = await getContacts(user?.id)
  console.log('contacts', contacts)

  if (!contacts || contacts.length === 0) {
    return (
      <div>
        please{" "}
        <Link href="/contact/new" className="text-blue-500 underline">
          Add a contact
        </Link>{" "}
        to your contact list.
      </div>
    )
  }

  return (
    <div>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='font-bold'>Your Contacts</h1>
        <Link href="/contact/new" className="text-blue-500 underline">
          Add New Contact
        </Link>
      </div>

      <ContactList contacts={contacts}/>
    </div>
  )
}

export default ContactPage