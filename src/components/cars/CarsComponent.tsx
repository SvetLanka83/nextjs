import {getAllCars} from "@/services/api.service";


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
