"use server"

import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import axios from "axios";
import { UserType } from "../_types/user";
import { deleteSessionCookie, setSessionCookie } from "../_lib/session";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const loginAction = async(formData: FormData) => {
    console.log('form:', formData)
    try{
        const res = await axios.get(`${API_URL}/users?email=${formData.get("email")}&password=${formData.get("password")}`);
        const user: UserType = await res.data[0];
        console.log('user:', user)
        if (!user) throw new Error("Invalid credentials");
        await setSessionCookie({name: user.name, email: user.email, id: user.id});
        redirect("/register")
    } catch (error) {
        if (isRedirectError(error)) {
            throw error;
        }
        throw new Error("Login failed");
    }
}

export const logoutAction = async () => {
    await deleteSessionCookie();
    redirect("/login")
}