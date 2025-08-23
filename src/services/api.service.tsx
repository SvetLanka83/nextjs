import {ICar} from "@/models/ICar";


export const getAllCars = async ():Promise<ICar[]> => {
   const cars = await fetch('http://owu.linkpc.net/carsAPI/v1/cars')
           .then(value => value.json());
   return cars;
}

