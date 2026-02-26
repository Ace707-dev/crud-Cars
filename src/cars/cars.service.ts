import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from 'src/core/models/car.entity';

@Injectable()
export class CarsService {
    
    private cars : Car[] = [
        {
            id: 1,
            name: 'nissan',
            model: 'tsuru',
            descripcion: "autazo"
        },
        {
            id: 2,
            name: 'kia',
            model: 'Rio',
            descripcion: "malisimo"
        },
        {
            id: 3,
            name: 'Ferrari',
            model: 'F40',
            descripcion: "the goat"
        },
        {
            id: 4,
            name: 'Pagani',
            model: 'Huayra',
            descripcion: "The goat x2"
        }
    ]

    getAllCars(): Car[] {
        return this.cars;
    }

    getCarById(id: number): Car {
        const car = this.cars.find(c => c.id === id);
        if (!car) throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }

    createCar(car: CreateCar): Car {
        const ids = this.cars.map(c => c.id);
        const nextId = Math.max(...ids) + 1;
        const newCar: Car = {
            id: nextId,
            ...car
        }

        this.cars.push(newCar);
        return newCar;
    }

    updateCar(id: number, car: CreateCar): Car {
        const index = this.cars.findIndex(c => c.id === id);
        if (index === -1) throw new NotFoundException(`Car with id ${id} not found`);
        const updatedCar: Car = {
            id,
            ...car
        }
        this.cars[index] = updatedCar;
        return updatedCar;
    }

    deleteCar(id: number): void {
        const index = this.cars.findIndex(c => c.id === id);
        if (index === -1) throw new NotFoundException(`Car with id ${id} not found`);
        this.cars.splice(index, 1);
    }
}
