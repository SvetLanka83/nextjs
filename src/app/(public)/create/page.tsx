"use client";

import { useForm } from "react-hook-form";
import type { ICar } from "@/models/ICar";
import { addCar } from "@/services/api.service";
import { useRouter } from "next/navigation";

export default function CreateCarPage() {
    const router = useRouter();
    const { register, handleSubmit, formState:{errors,isSubmitting}, reset } =
        useForm<ICar>({ mode: "all" });

    const onSubmit = async (v: ICar) => {
        await addCar({ brand: v.brand.trim(), price: Number(v.price), year: Number(v.year) });
        reset();
        router.push("/cars");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <input {...register("brand", { required: "Brand required" })} placeholder="brand" />
                <div>{errors.brand?.message}</div>
            </div>
            <div>
                <input type="number" {...register("price", { valueAsNumber: true, required: "Price required" })} placeholder="price" />
                <div>{errors.price?.message}</div>
            </div>
            <div>
                <input type="number" {...register("year", { valueAsNumber: true, required: "Year required" })} placeholder="year" />
                <div>{errors.year?.message}</div>
            </div>
            <button disabled={isSubmitting}>save car</button>
        </form>
    );
}
