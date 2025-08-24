"use client";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { carValidator, type CarForm } from "@/validator/carValidator";
import { addCar } from "@/services/api.service";
import { useRouter } from "next/navigation";

export default function CreateCarPage() {
    const router = useRouter();

    const { register, handleSubmit, formState:{ errors, isSubmitting }, reset } =
        useForm<CarForm>({
            mode: "all",
            resolver: joiResolver(carValidator, { abortEarly: false }),
        });

    const onSubmit = async (v: CarForm) => {
        await addCar({ brand: v.brand.trim(), price: v.price, year: v.year });
        reset();
        router.push("/cars");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input placeholder="brand" {...register("brand")} />
            <div>{errors.brand?.message as string}</div>

            <input type="number" placeholder="price" {...register("price", { valueAsNumber: true })} />
            <div>{errors.price?.message as string}</div>

            <input type="number" placeholder="year" {...register("year", { valueAsNumber: true })} />
            <div>{errors.year?.message as string}</div>

            <button disabled={isSubmitting}>save car</button>
        </form>
    );
}
