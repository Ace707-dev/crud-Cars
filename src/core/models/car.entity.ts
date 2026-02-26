export interface Car {
    id: number;
    name: String;
    model: String;
    descripcion: String;
}

export interface CreateCar{
    name: String;
    model: String;
    descripcion: String;
}

export interface UpdateCar{
    name?: String;
    model?: String;
    descripcion?: String;
}

export interface DeleteCar{
    id: number;
}