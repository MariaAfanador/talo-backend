"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedUsers = void 0;
const users_enum_1 = require("../../../shared/enums/users.enum");
const users_entity_1 = require("../../entities/users.entity");
const numbers_constant_1 = require("../../../shared/constants/numbers.constant");
const faker_1 = require("@faker-js/faker");
const professions = {
    Mascotas: [
        'Cuidador y paseador de perros a domicilio',
        'Estilista y peluquero canino a domicilio',
        'Veterinario de mascotas a domicilio',
        'Adiestrador y terapeuta conductual de mascotas',
        'Especialista en cuidado y hospedaje de mascotas',
    ],
    Tecnología: [
        'Técnico reparador de computadoras y dispositivos móviles',
        'Especialista en soporte y mantenimiento de redes',
        'Instalador y configurador de sistemas de seguridad',
        'Desarrollador web y programador freelance',
        'Consultor en tecnología y transformación digital',
    ],
    Aseo: [
        'Especialista en limpieza y desinfección profesional',
        'Técnico en limpieza y mantenimiento de alfombras',
        'Experto en limpieza y restauración de muebles',
        'Profesional en limpieza y organización de espacios',
        'Especialista en limpieza y sanitización de oficinas',
    ],
    Salud: [
        'Enfermero y cuidador de personas mayores',
        'Fisioterapeuta y rehabilitador físico a domicilio',
        'Nutricionista y asesor en salud alimentaria',
        'Terapeuta y masajista profesional',
        'Psicólogo y consejero de bienestar emocional',
    ],
};
const seedUsers = async (dataSource, cities, categories) => {
    const repository = dataSource.getRepository(users_entity_1.Users);
    const count = await repository.count();
    if (count > numbers_constant_1.ZERO)
        return repository.find();
    const password = 'wsMaster123.';
    const getRandomProfessionAndCategory = () => {
        const categoryNames = Object.keys(professions);
        const categoryName = categoryNames[Math.floor(Math.random() * categoryNames.length)];
        const professionsArray = professions[categoryName];
        const professionIndex = Math.floor(Math.random() * professionsArray.length);
        const profession = professionsArray[professionIndex];
        const category = categories.find((c) => c.name === categoryName);
        return { profession, category };
    };
    const fakeUsers = faker_1.fakerES.helpers.multiple(() => {
        const { profession, category } = getRandomProfessionAndCategory();
        return repository.create({
            name: faker_1.fakerES.person.firstName(),
            lastName: faker_1.fakerES.person.lastName(),
            email: faker_1.fakerES.internet.email(),
            image: faker_1.fakerES.image.avatar(),
            password,
            signupSource: users_enum_1.SignupSource.LOCAL,
            intentions: [users_enum_1.Intentions.OFFERER, users_enum_1.Intentions.REQUESTER],
            cities: cities[numbers_constant_1.ZERO],
            profession,
            categories: category ? [category] : [],
            bio: faker_1.fakerES.lorem.paragraph(),
        });
    }, {
        count: 16,
    });
    return repository.save([
        repository.create({
            name: faker_1.fakerES.person.firstName(),
            lastName: faker_1.fakerES.person.lastName(),
            email: 'ws@mail.com',
            image: faker_1.fakerES.image.avatar(),
            password,
            signupSource: users_enum_1.SignupSource.LOCAL,
            isAdmin: true,
            intentions: [users_enum_1.Intentions.OFFERER, users_enum_1.Intentions.REQUESTER],
            cities: cities[numbers_constant_1.ZERO],
        }),
        ...fakeUsers,
    ]);
};
exports.seedUsers = seedUsers;
//# sourceMappingURL=users.seed.js.map