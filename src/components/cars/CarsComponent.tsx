import {getAllCars} from "@/services/api.service";
import Link from "next/link";

export const CarsComponent = async () => {
    const cars = await getAllCars();

    return (
        <>{cars.map((car) => (
            <div key={car.id}>
                {car.id} - {car.brand}
            </div>
        ))}</>
    );
};
