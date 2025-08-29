import { PaginationQueryDto } from './pagination.dto';
export declare const PaginationQuery: (...dataOrPipes: (keyof PaginationQueryDto | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
export declare const ApiPaginationQuery: () => <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
