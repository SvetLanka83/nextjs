"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const BASE = "http://owu.linkpc.net/carsAPI/v1";

export async function createCarAction(formData: FormData): Promise<void> {
    const brand = (formData.get("brand") as string)?.trim() || "";
    const price = Number(formData.get("price"));
    const year  = Number(formData.get("year"));

    if (!brand || Number.isNaN(price) || Number.isNaN(year)) {
        redirect("/cars/create?error=invalid");

    }

    const res = await fetch(`${BASE}/cars`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brand, price, year }),
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`API error ${res.status}`);
    }

    revalidatePath("/cars");
    redirect("/cars");
}
