"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCountries = void 0;
const countries_entity_1 = require("../../entities/countries.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const seedCountries = async (dataSource) => {
    const repository = dataSource.getRepository(countries_entity_1.Countries);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    return repository.save([repository.create({ name: 'Colombia', code: 'CO' })]);
};
exports.seedCountries = seedCountries;
//# sourceMappingURL=countries.seed.js.map