import { QueryFiltersDto } from '../dtos/query-filters.dto';
export declare const QueryFilters: (...dataOrPipes: (keyof QueryFiltersDto | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
export declare const ApiQueryFilters: () => <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
