import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
// los pipes no son necesarios agregarlos a todos los modulos
// a menos que los vaya a usar en varios modulos, si solo lo voy a usar en uno, lo agrego a ese modulo
@Injectable()
export class UppercasepipePipe implements PipeTransform {
  transform(value: String) {
    return value.toUpperCase();
  }
}
