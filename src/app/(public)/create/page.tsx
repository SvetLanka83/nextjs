"use client";

import { useForm } from "react-hook-form";
import type { ICar } from "@/models/ICar";
import { carsApi } from "@/services/cars.api";
import { useRouter } from "next/navigation";

export default function CreateCarPage() {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ICar>({ mode: "all" });

    async function onSubmit(values: ICar) {
        await carsApi.create({
            brand: values.brand.trim(),
            price: Number(values.price),
            year: Number(values.year),
        });
        reset();
        router.push("/cars");     // вернёмся к списку
        // Если список кэшировался, добавь на странице списка force-dynamic (см. выше)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <input
                    type="text"
                    placeholder="brand"
                    {...register("brand", { required: "Brand required", minLength: { value: 2, message: "Min 2 chars" } })}
                />
                <div>{errors.brand?.message}</div>
            </div>

            <div>
                <input
                    type="number"
                    placeholder="price"
                    {...register("price", { valueAsNumber: true, required: "Price required", min: { value: 0, message: ">= 0" } })}
                />
                <div>{errors.price?.message}</div>
            </div>

            <div>
                <input
                    type="number"
                    placeholder="year"
                    {...register("year", { valueAsNumber: true, required: "Year required", min: { value: 1900, message: ">= 1900" } })}
                />
                <div>{errors.year?.message}</div>
            </div>

            <button disabled={isSubmitting}>save car</button>
        </form>
    );
}
