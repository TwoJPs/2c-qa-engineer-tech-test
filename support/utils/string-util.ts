
export class StringUtil {

    async getRandomValue(length: number): Promise<number> {
        return Math.floor(Math.random() * length);
    }

    async randomString(length: number, type: 'alpha' | 'numeric' | 'alphanumeric' | 'hex' = 'alphanumeric'): Promise<string> {
        const chars = {
            alpha: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
            numeric: '0123456789',
            alphanumeric: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
            hex: '0123456789abcdef'
        };

        const charset = chars[type];
        let result = '';

        for (let i = 0; i < length; i++) {
            result += charset.charAt(Math.floor(Math.random() * charset.length));
        }

        return result;
    }

    async randomIntBetween(min: number, max: number): Promise<number> {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    async randomFloatBetween(min: number, max: number, precision: number = 0.01): Promise<number> {
        return parseFloat((Math.random() * (max - min) + min).toFixed(precision));
    }
}
