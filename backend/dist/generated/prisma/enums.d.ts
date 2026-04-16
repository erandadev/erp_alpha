export declare const UserRole: {
    readonly SUPER_ADMIN: "SUPER_ADMIN";
    readonly COMPANY_ADMIN: "COMPANY_ADMIN";
    readonly ACCOUNTANT: "ACCOUNTANT";
    readonly WAREHOUSE_MANAGER: "WAREHOUSE_MANAGER";
    readonly MANUFACTURING_MANAGER: "MANUFACTURING_MANAGER";
    readonly VIEWER: "VIEWER";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
