"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Main1752447367500 = void 0;
const users_seed_1 = require("./logic/users.seed");
const countries_seed_1 = require("./logic/countries.seed");
const states_seed_1 = require("./logic/states.seed");
const cities_seed_1 = require("./logic/cities.seed");
const categories_seed_1 = require("./logic/categories.seed");
const plans_seed_1 = require("./logic/plans.seed");
class Main1752447367500 {
    track = false;
    async run(dataSource) {
        const countries = await (0, countries_seed_1.seedCountries)(dataSource);
        const states = await (0, states_seed_1.seedStates)(dataSource, countries);
        const cities = await (0, cities_seed_1.seedCities)(dataSource, states);
        const categories = await (0, categories_seed_1.seedCategories)(dataSource);
        await (0, users_seed_1.seedUsers)(dataSource, cities, categories);
        await (0, plans_seed_1.seedPlans)(dataSource);
    }
}
exports.Main1752447367500 = Main1752447367500;
//# sourceMappingURL=1752447367500-main.js.map