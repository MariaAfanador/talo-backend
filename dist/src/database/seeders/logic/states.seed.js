"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedStates = void 0;
const states_entity_1 = require("../../entities/states.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const seedStates = async (dataSource, countries) => {
    const repository = dataSource.getRepository(states_entity_1.States);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    return repository.save([
        repository.create({
            name: 'Cundinamarca',
            countries: countries[numbers_constant_1.ZERO],
        }),
    ]);
};
exports.seedStates = seedStates;
//# sourceMappingURL=states.seed.js.map