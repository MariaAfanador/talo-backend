"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCities = void 0;
const cities_entity_1 = require("../../entities/cities.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const seedCities = async (dataSource, states) => {
    const repository = dataSource.getRepository(cities_entity_1.Cities);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    return repository.save([
        repository.create({ name: 'Bogotá', states: states[numbers_constant_1.ZERO] }),
    ]);
};
exports.seedCities = seedCities;
//# sourceMappingURL=cities.seed.js.map