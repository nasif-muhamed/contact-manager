import ContactForm from '@/app/_components/ContactForm'
import React from 'react'

const CreateNewContactPage = () => {
  return (
    <div className='max-width-md mx-auto p-6 bg-white rounded-lg shadow-md'>
      <h1 className='text-2xl font-bold mb-6'>Create New Contact</h1>

      <ContactForm formType="create" contact={null} />
    </div>
  )
}

export default CreateNewContactPage