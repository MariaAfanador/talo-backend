import { States } from './states.entity';
export declare class Countries {
    id: string;
    name: string;
    code: string;
    states: States[];
    createdAt: Date;
    updatedAt: Date;
}
