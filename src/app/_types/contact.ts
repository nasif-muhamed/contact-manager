export interface ContactType {
    id: string;
    name: string;
    email: string;
    userId: string | undefined;
}

export type CreateContactType = Omit<ContactType, "id">;

export type UpdateContactType = Partial<Omit<ContactType, "userId">>;
