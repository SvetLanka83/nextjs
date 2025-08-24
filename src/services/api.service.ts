import { ICar } from "@/models/ICar";

const BASE = "http://owu.linkpc.net/carsAPI/v1";

export async function getAllCars(): Promise<ICar[]> {
   const res = await fetch(`${BASE}/cars`, { cache: "no-store" });
   if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
   return res.json();
}

export async function addCar(data: Omit<ICar, "id">): Promise<ICar> {
   const res = await fetch(`${BASE}/cars`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
   });
   if (!res.ok) throw new Error(await res.text().catch(() => "Create failed"));
   return res.json();
}
