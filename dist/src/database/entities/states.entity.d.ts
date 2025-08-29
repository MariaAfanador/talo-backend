import { Countries } from './countries.entity';
import { Cities } from './cities.entity';
export declare class States {
    id: string;
    name: string;
    countries: Countries;
    cities: Cities[];
    createdAt: Date;
    updatedAt: Date;
}
