import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasepipePipe } from 'src/core/pipes/uppercasepipe/uppercasepipe.pipe';
import type { Car, CreateCar } from 'src/core/models/car.entity';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService: CarsService){

    }

     @Patch(':id')
    updateCar(@Param('id', ParseIntPipe) id: number, @Body() body: CreateCar){
        const result = this.carsService.updateCar(id, body);
        return result;
    }

    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: number){
        return this.carsService.getCarById(id);
    }

    @Post(':car')
    createCar(@Body() body: CreateCar){
        const result = this.carsService.createCar(body);
        return result;
    }

    @Get()
    findAllCars(){
        return this.carsService.getAllCars();
    }


    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number){
        const result = this.carsService.deleteCar(id);
        return result;
    }
}
