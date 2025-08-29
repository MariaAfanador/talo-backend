"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCategories = void 0;
const categories_entity_1 = require("../../entities/categories.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const seedCategories = async (dataSource) => {
    const repository = dataSource.getRepository(categories_entity_1.Categories);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    return repository.save([
        repository.create({ name: 'Aseo' }),
        repository.create({ name: 'Mascotas' }),
        repository.create({ name: 'Tecnología' }),
        repository.create({ name: 'Salud' }),
        repository.create({ name: 'Hogar' }),
        repository.create({ name: 'Deportes' }),
        repository.create({ name: 'Jardinería' }),
        repository.create({ name: 'Ropa' }),
        repository.create({ name: 'Juguetes' }),
        repository.create({ name: 'Alimentos' }),
        repository.create({ name: 'Libros' }),
        repository.create({ name: 'Muebles' }),
        repository.create({ name: 'Herramientas' }),
        repository.create({ name: 'Viajes' }),
        repository.create({ name: 'Belleza' }),
        repository.create({ name: 'Electrodomésticos' }),
        repository.create({ name: 'Automotriz' }),
        repository.create({ name: 'Oficina' }),
        repository.create({ name: 'Arte' }),
        repository.create({ name: 'Fotografía' }),
        repository.create({ name: 'Música' }),
        repository.create({ name: 'Cuidado Personal' }),
        repository.create({ name: 'Joyería' }),
        repository.create({ name: 'Bebés' }),
        repository.create({ name: 'Deportes al Aire Libre' }),
    ]);
};
exports.seedCategories = seedCategories;
//# sourceMappingURL=categories.seed.js.map