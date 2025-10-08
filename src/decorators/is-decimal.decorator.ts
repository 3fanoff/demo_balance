import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsDecimal(precision: number, scale: number, validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string) {
        registerDecorator({
            name: 'isDecimal',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value: any) {
                    if (typeof value !== 'number') return false;

                    const stringValue = value.toString();
                    const parts = stringValue.split('.');

                    if (parts[0].length > precision - scale) {
                        return false;
                    }

                    return !(parts[1] && parts[1].length > scale);
                },
                defaultMessage(args: ValidationArguments) {
                    return `${args.property} must be a number with precision ${precision} and scale ${scale}`;
                },
            },
        });
    };
}
