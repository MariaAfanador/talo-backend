"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedPlans = void 0;
const plans_entity_1 = require("../../entities/plans.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const seedPlans = async (dataSource) => {
    const repository = dataSource.getRepository(plans_entity_1.Plans);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    return repository.save([
        repository.create({
            name: 'Premium',
            description: 'Acceso a todas las funcionalidades premium',
            price: 50000,
        }),
    ]);
};
exports.seedPlans = seedPlans;
//# sourceMappingURL=plans.seed.js.map