"use server";

import { createContact, deleteContact, updateContact } from "@/api/contacts";
import { revalidatePath } from "next/cache";
import { getSessionCookie } from "../_lib/session";
import { CreateContactType } from "../_types/contact";


type ActionState =
  | { success: true }
  | { error: string }
  | null;

export const createContactAction = async (
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> => {
  if(!formData) {
    return { error: 'No form data provided' };
  }
  const user = await getSessionCookie();
  const newContact: CreateContactType = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    userId: user?.id || '',
  }

  try {
    await createContact(newContact);
    revalidatePath('/contact');
    return { success: true };
  } catch (error) {
    console.log('Error Creating contact:', error);
    return { error: 'Failed to create contact' };
  }
};

export const deleteContactAction = async (
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> => {
  const contactId = formData.get('id') as string;
  try {
    await deleteContact(contactId);
    revalidatePath('/contact');
    return { success: true };
  } catch (error) {
    console.log('Failed to delete contact:', error);
    return { error: 'Failed to delete contact' };
  }
};

export const updateContactAction = async (
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> => {
  const id = formData.get('id') as string;
  const user = await getSessionCookie();
  const updatedContact = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    userId: user?.id,
  };

  try {
    await updateContact(id, updatedContact);
    revalidatePath('/contact');
    return { success: true };
  } catch {
    return { error: "Failed to update contact" };
  }
};
