import {getAllCars} from "@/services/api.service";
import Link from "next/link";

export const CarsComponent = async () => {
    const cars = await getAllCars();

    return (
        <div>
            {
                cars.map((car) => <div key={car.id}>
                    <Link href={{pathname:'/cars/' + car.id.toString(),query:{data:JSON.stringify(car)}}}>{car.id}{car.name}</Link>
                </div>)
            };
        </div>
    );
};
