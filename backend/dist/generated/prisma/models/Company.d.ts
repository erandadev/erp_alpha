import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type CompanyModel = runtime.Types.Result.DefaultSelection<Prisma.$CompanyPayload>;
export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null;
    _avg: CompanyAvgAggregateOutputType | null;
    _sum: CompanySumAggregateOutputType | null;
    _min: CompanyMinAggregateOutputType | null;
    _max: CompanyMaxAggregateOutputType | null;
};
export type CompanyAvgAggregateOutputType = {
    id: number | null;
    createdById: number | null;
    updatedById: number | null;
};
export type CompanySumAggregateOutputType = {
    id: number | null;
    createdById: number | null;
    updatedById: number | null;
};
export type CompanyMinAggregateOutputType = {
    id: number | null;
    leagalName: string | null;
    shortCode: string | null;
    phoneNumber: string | null;
    regisredAddress: string | null;
    brNumber: string | null;
    tinNumber: string | null;
    createdAt: Date | null;
    createdById: number | null;
    updatedById: number | null;
};
export type CompanyMaxAggregateOutputType = {
    id: number | null;
    leagalName: string | null;
    shortCode: string | null;
    phoneNumber: string | null;
    regisredAddress: string | null;
    brNumber: string | null;
    tinNumber: string | null;
    createdAt: Date | null;
    createdById: number | null;
    updatedById: number | null;
};
export type CompanyCountAggregateOutputType = {
    id: number;
    leagalName: number;
    shortCode: number;
    phoneNumber: number;
    regisredAddress: number;
    brNumber: number;
    tinNumber: number;
    createdAt: number;
    createdById: number;
    updatedById: number;
    _all: number;
};
export type CompanyAvgAggregateInputType = {
    id?: true;
    createdById?: true;
    updatedById?: true;
};
export type CompanySumAggregateInputType = {
    id?: true;
    createdById?: true;
    updatedById?: true;
};
export type CompanyMinAggregateInputType = {
    id?: true;
    leagalName?: true;
    shortCode?: true;
    phoneNumber?: true;
    regisredAddress?: true;
    brNumber?: true;
    tinNumber?: true;
    createdAt?: true;
    createdById?: true;
    updatedById?: true;
};
export type CompanyMaxAggregateInputType = {
    id?: true;
    leagalName?: true;
    shortCode?: true;
    phoneNumber?: true;
    regisredAddress?: true;
    brNumber?: true;
    tinNumber?: true;
    createdAt?: true;
    createdById?: true;
    updatedById?: true;
};
export type CompanyCountAggregateInputType = {
    id?: true;
    leagalName?: true;
    shortCode?: true;
    phoneNumber?: true;
    regisredAddress?: true;
    brNumber?: true;
    tinNumber?: true;
    createdAt?: true;
    createdById?: true;
    updatedById?: true;
    _all?: true;
};
export type CompanyAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompanyWhereInput;
    orderBy?: Prisma.CompanyOrderByWithRelationInput | Prisma.CompanyOrderByWithRelationInput[];
    cursor?: Prisma.CompanyWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CompanyCountAggregateInputType;
    _avg?: CompanyAvgAggregateInputType;
    _sum?: CompanySumAggregateInputType;
    _min?: CompanyMinAggregateInputType;
    _max?: CompanyMaxAggregateInputType;
};
export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
    [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCompany[P]> : Prisma.GetScalarType<T[P], AggregateCompany[P]>;
};
export type CompanyGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompanyWhereInput;
    orderBy?: Prisma.CompanyOrderByWithAggregationInput | Prisma.CompanyOrderByWithAggregationInput[];
    by: Prisma.CompanyScalarFieldEnum[] | Prisma.CompanyScalarFieldEnum;
    having?: Prisma.CompanyScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CompanyCountAggregateInputType | true;
    _avg?: CompanyAvgAggregateInputType;
    _sum?: CompanySumAggregateInputType;
    _min?: CompanyMinAggregateInputType;
    _max?: CompanyMaxAggregateInputType;
};
export type CompanyGroupByOutputType = {
    id: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt: Date;
    createdById: number;
    updatedById: number | null;
    _count: CompanyCountAggregateOutputType | null;
    _avg: CompanyAvgAggregateOutputType | null;
    _sum: CompanySumAggregateOutputType | null;
    _min: CompanyMinAggregateOutputType | null;
    _max: CompanyMaxAggregateOutputType | null;
};
export type GetCompanyGroupByPayload<T extends CompanyGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CompanyGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CompanyGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CompanyGroupByOutputType[P]>;
}>>;
export type CompanyWhereInput = {
    AND?: Prisma.CompanyWhereInput | Prisma.CompanyWhereInput[];
    OR?: Prisma.CompanyWhereInput[];
    NOT?: Prisma.CompanyWhereInput | Prisma.CompanyWhereInput[];
    id?: Prisma.IntFilter<"Company"> | number;
    leagalName?: Prisma.StringFilter<"Company"> | string;
    shortCode?: Prisma.StringFilter<"Company"> | string;
    phoneNumber?: Prisma.StringFilter<"Company"> | string;
    regisredAddress?: Prisma.StringFilter<"Company"> | string;
    brNumber?: Prisma.StringFilter<"Company"> | string;
    tinNumber?: Prisma.StringFilter<"Company"> | string;
    createdAt?: Prisma.DateTimeFilter<"Company"> | Date | string;
    createdById?: Prisma.IntFilter<"Company"> | number;
    updatedById?: Prisma.IntNullableFilter<"Company"> | number | null;
    createdBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    updatedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type CompanyOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leagalName?: Prisma.SortOrder;
    shortCode?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    regisredAddress?: Prisma.SortOrder;
    brNumber?: Prisma.SortOrder;
    tinNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdBy?: Prisma.UserOrderByWithRelationInput;
    updatedBy?: Prisma.UserOrderByWithRelationInput;
};
export type CompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    shortCode?: string;
    brNumber?: string;
    tinNumber?: string;
    AND?: Prisma.CompanyWhereInput | Prisma.CompanyWhereInput[];
    OR?: Prisma.CompanyWhereInput[];
    NOT?: Prisma.CompanyWhereInput | Prisma.CompanyWhereInput[];
    leagalName?: Prisma.StringFilter<"Company"> | string;
    phoneNumber?: Prisma.StringFilter<"Company"> | string;
    regisredAddress?: Prisma.StringFilter<"Company"> | string;
    createdAt?: Prisma.DateTimeFilter<"Company"> | Date | string;
    createdById?: Prisma.IntFilter<"Company"> | number;
    updatedById?: Prisma.IntNullableFilter<"Company"> | number | null;
    createdBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    updatedBy?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "shortCode" | "brNumber" | "tinNumber">;
export type CompanyOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leagalName?: Prisma.SortOrder;
    shortCode?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    regisredAddress?: Prisma.SortOrder;
    brNumber?: Prisma.SortOrder;
    tinNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.CompanyCountOrderByAggregateInput;
    _avg?: Prisma.CompanyAvgOrderByAggregateInput;
    _max?: Prisma.CompanyMaxOrderByAggregateInput;
    _min?: Prisma.CompanyMinOrderByAggregateInput;
    _sum?: Prisma.CompanySumOrderByAggregateInput;
};
export type CompanyScalarWhereWithAggregatesInput = {
    AND?: Prisma.CompanyScalarWhereWithAggregatesInput | Prisma.CompanyScalarWhereWithAggregatesInput[];
    OR?: Prisma.CompanyScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CompanyScalarWhereWithAggregatesInput | Prisma.CompanyScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Company"> | number;
    leagalName?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    shortCode?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    phoneNumber?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    regisredAddress?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    brNumber?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    tinNumber?: Prisma.StringWithAggregatesFilter<"Company"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Company"> | Date | string;
    createdById?: Prisma.IntWithAggregatesFilter<"Company"> | number;
    updatedById?: Prisma.IntNullableWithAggregatesFilter<"Company"> | number | null;
};
export type CompanyCreateInput = {
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedCompaniesInput;
    updatedBy?: Prisma.UserCreateNestedOneWithoutUpdatedCompaniesInput;
};
export type CompanyUncheckedCreateInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdById: number;
    updatedById?: number | null;
};
export type CompanyUpdateInput = {
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedCompaniesNestedInput;
    updatedBy?: Prisma.UserUpdateOneWithoutUpdatedCompaniesNestedInput;
};
export type CompanyUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdById?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type CompanyCreateManyInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdById: number;
    updatedById?: number | null;
};
export type CompanyUpdateManyMutationInput = {
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CompanyUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdById?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type CompanyListRelationFilter = {
    every?: Prisma.CompanyWhereInput;
    some?: Prisma.CompanyWhereInput;
    none?: Prisma.CompanyWhereInput;
};
export type CompanyOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CompanyCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagalName?: Prisma.SortOrder;
    shortCode?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    regisredAddress?: Prisma.SortOrder;
    brNumber?: Prisma.SortOrder;
    tinNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
};
export type CompanyAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
};
export type CompanyMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagalName?: Prisma.SortOrder;
    shortCode?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    regisredAddress?: Prisma.SortOrder;
    brNumber?: Prisma.SortOrder;
    tinNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
};
export type CompanyMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leagalName?: Prisma.SortOrder;
    shortCode?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    regisredAddress?: Prisma.SortOrder;
    brNumber?: Prisma.SortOrder;
    tinNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
};
export type CompanySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdById?: Prisma.SortOrder;
    updatedById?: Prisma.SortOrder;
};
export type CompanyCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput> | Prisma.CompanyCreateWithoutCreatedByInput[] | Prisma.CompanyUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutCreatedByInput | Prisma.CompanyCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.CompanyCreateManyCreatedByInputEnvelope;
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
};
export type CompanyCreateNestedManyWithoutUpdatedByInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput> | Prisma.CompanyCreateWithoutUpdatedByInput[] | Prisma.CompanyUncheckedCreateWithoutUpdatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutUpdatedByInput | Prisma.CompanyCreateOrConnectWithoutUpdatedByInput[];
    createMany?: Prisma.CompanyCreateManyUpdatedByInputEnvelope;
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
};
export type CompanyUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput> | Prisma.CompanyCreateWithoutCreatedByInput[] | Prisma.CompanyUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutCreatedByInput | Prisma.CompanyCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.CompanyCreateManyCreatedByInputEnvelope;
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
};
export type CompanyUncheckedCreateNestedManyWithoutUpdatedByInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput> | Prisma.CompanyCreateWithoutUpdatedByInput[] | Prisma.CompanyUncheckedCreateWithoutUpdatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutUpdatedByInput | Prisma.CompanyCreateOrConnectWithoutUpdatedByInput[];
    createMany?: Prisma.CompanyCreateManyUpdatedByInputEnvelope;
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
};
export type CompanyUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput> | Prisma.CompanyCreateWithoutCreatedByInput[] | Prisma.CompanyUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutCreatedByInput | Prisma.CompanyCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.CompanyUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.CompanyUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.CompanyCreateManyCreatedByInputEnvelope;
    set?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    disconnect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    delete?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    update?: Prisma.CompanyUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.CompanyUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.CompanyUpdateManyWithWhereWithoutCreatedByInput | Prisma.CompanyUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
};
export type CompanyUpdateManyWithoutUpdatedByNestedInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput> | Prisma.CompanyCreateWithoutUpdatedByInput[] | Prisma.CompanyUncheckedCreateWithoutUpdatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutUpdatedByInput | Prisma.CompanyCreateOrConnectWithoutUpdatedByInput[];
    upsert?: Prisma.CompanyUpsertWithWhereUniqueWithoutUpdatedByInput | Prisma.CompanyUpsertWithWhereUniqueWithoutUpdatedByInput[];
    createMany?: Prisma.CompanyCreateManyUpdatedByInputEnvelope;
    set?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    disconnect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    delete?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    update?: Prisma.CompanyUpdateWithWhereUniqueWithoutUpdatedByInput | Prisma.CompanyUpdateWithWhereUniqueWithoutUpdatedByInput[];
    updateMany?: Prisma.CompanyUpdateManyWithWhereWithoutUpdatedByInput | Prisma.CompanyUpdateManyWithWhereWithoutUpdatedByInput[];
    deleteMany?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
};
export type CompanyUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput> | Prisma.CompanyCreateWithoutCreatedByInput[] | Prisma.CompanyUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutCreatedByInput | Prisma.CompanyCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.CompanyUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.CompanyUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.CompanyCreateManyCreatedByInputEnvelope;
    set?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    disconnect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    delete?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    update?: Prisma.CompanyUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.CompanyUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.CompanyUpdateManyWithWhereWithoutCreatedByInput | Prisma.CompanyUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
};
export type CompanyUncheckedUpdateManyWithoutUpdatedByNestedInput = {
    create?: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput> | Prisma.CompanyCreateWithoutUpdatedByInput[] | Prisma.CompanyUncheckedCreateWithoutUpdatedByInput[];
    connectOrCreate?: Prisma.CompanyCreateOrConnectWithoutUpdatedByInput | Prisma.CompanyCreateOrConnectWithoutUpdatedByInput[];
    upsert?: Prisma.CompanyUpsertWithWhereUniqueWithoutUpdatedByInput | Prisma.CompanyUpsertWithWhereUniqueWithoutUpdatedByInput[];
    createMany?: Prisma.CompanyCreateManyUpdatedByInputEnvelope;
    set?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    disconnect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    delete?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    connect?: Prisma.CompanyWhereUniqueInput | Prisma.CompanyWhereUniqueInput[];
    update?: Prisma.CompanyUpdateWithWhereUniqueWithoutUpdatedByInput | Prisma.CompanyUpdateWithWhereUniqueWithoutUpdatedByInput[];
    updateMany?: Prisma.CompanyUpdateManyWithWhereWithoutUpdatedByInput | Prisma.CompanyUpdateManyWithWhereWithoutUpdatedByInput[];
    deleteMany?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CompanyCreateWithoutCreatedByInput = {
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    updatedBy?: Prisma.UserCreateNestedOneWithoutUpdatedCompaniesInput;
};
export type CompanyUncheckedCreateWithoutCreatedByInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    updatedById?: number | null;
};
export type CompanyCreateOrConnectWithoutCreatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput>;
};
export type CompanyCreateManyCreatedByInputEnvelope = {
    data: Prisma.CompanyCreateManyCreatedByInput | Prisma.CompanyCreateManyCreatedByInput[];
    skipDuplicates?: boolean;
};
export type CompanyCreateWithoutUpdatedByInput = {
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedCompaniesInput;
};
export type CompanyUncheckedCreateWithoutUpdatedByInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdById: number;
};
export type CompanyCreateOrConnectWithoutUpdatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput>;
};
export type CompanyCreateManyUpdatedByInputEnvelope = {
    data: Prisma.CompanyCreateManyUpdatedByInput | Prisma.CompanyCreateManyUpdatedByInput[];
    skipDuplicates?: boolean;
};
export type CompanyUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    update: Prisma.XOR<Prisma.CompanyUpdateWithoutCreatedByInput, Prisma.CompanyUncheckedUpdateWithoutCreatedByInput>;
    create: Prisma.XOR<Prisma.CompanyCreateWithoutCreatedByInput, Prisma.CompanyUncheckedCreateWithoutCreatedByInput>;
};
export type CompanyUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    data: Prisma.XOR<Prisma.CompanyUpdateWithoutCreatedByInput, Prisma.CompanyUncheckedUpdateWithoutCreatedByInput>;
};
export type CompanyUpdateManyWithWhereWithoutCreatedByInput = {
    where: Prisma.CompanyScalarWhereInput;
    data: Prisma.XOR<Prisma.CompanyUpdateManyMutationInput, Prisma.CompanyUncheckedUpdateManyWithoutCreatedByInput>;
};
export type CompanyScalarWhereInput = {
    AND?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
    OR?: Prisma.CompanyScalarWhereInput[];
    NOT?: Prisma.CompanyScalarWhereInput | Prisma.CompanyScalarWhereInput[];
    id?: Prisma.IntFilter<"Company"> | number;
    leagalName?: Prisma.StringFilter<"Company"> | string;
    shortCode?: Prisma.StringFilter<"Company"> | string;
    phoneNumber?: Prisma.StringFilter<"Company"> | string;
    regisredAddress?: Prisma.StringFilter<"Company"> | string;
    brNumber?: Prisma.StringFilter<"Company"> | string;
    tinNumber?: Prisma.StringFilter<"Company"> | string;
    createdAt?: Prisma.DateTimeFilter<"Company"> | Date | string;
    createdById?: Prisma.IntFilter<"Company"> | number;
    updatedById?: Prisma.IntNullableFilter<"Company"> | number | null;
};
export type CompanyUpsertWithWhereUniqueWithoutUpdatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    update: Prisma.XOR<Prisma.CompanyUpdateWithoutUpdatedByInput, Prisma.CompanyUncheckedUpdateWithoutUpdatedByInput>;
    create: Prisma.XOR<Prisma.CompanyCreateWithoutUpdatedByInput, Prisma.CompanyUncheckedCreateWithoutUpdatedByInput>;
};
export type CompanyUpdateWithWhereUniqueWithoutUpdatedByInput = {
    where: Prisma.CompanyWhereUniqueInput;
    data: Prisma.XOR<Prisma.CompanyUpdateWithoutUpdatedByInput, Prisma.CompanyUncheckedUpdateWithoutUpdatedByInput>;
};
export type CompanyUpdateManyWithWhereWithoutUpdatedByInput = {
    where: Prisma.CompanyScalarWhereInput;
    data: Prisma.XOR<Prisma.CompanyUpdateManyMutationInput, Prisma.CompanyUncheckedUpdateManyWithoutUpdatedByInput>;
};
export type CompanyCreateManyCreatedByInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    updatedById?: number | null;
};
export type CompanyCreateManyUpdatedByInput = {
    id?: number;
    leagalName: string;
    shortCode: string;
    phoneNumber: string;
    regisredAddress: string;
    brNumber: string;
    tinNumber: string;
    createdAt?: Date | string;
    createdById: number;
};
export type CompanyUpdateWithoutCreatedByInput = {
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedBy?: Prisma.UserUpdateOneWithoutUpdatedCompaniesNestedInput;
};
export type CompanyUncheckedUpdateWithoutCreatedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type CompanyUncheckedUpdateManyWithoutCreatedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedById?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type CompanyUpdateWithoutUpdatedByInput = {
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedCompaniesNestedInput;
};
export type CompanyUncheckedUpdateWithoutUpdatedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdById?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompanyUncheckedUpdateManyWithoutUpdatedByInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    leagalName?: Prisma.StringFieldUpdateOperationsInput | string;
    shortCode?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    regisredAddress?: Prisma.StringFieldUpdateOperationsInput | string;
    brNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    tinNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdById?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CompanySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagalName?: boolean;
    shortCode?: boolean;
    phoneNumber?: boolean;
    regisredAddress?: boolean;
    brNumber?: boolean;
    tinNumber?: boolean;
    createdAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
}, ExtArgs["result"]["company"]>;
export type CompanySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagalName?: boolean;
    shortCode?: boolean;
    phoneNumber?: boolean;
    regisredAddress?: boolean;
    brNumber?: boolean;
    tinNumber?: boolean;
    createdAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
}, ExtArgs["result"]["company"]>;
export type CompanySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leagalName?: boolean;
    shortCode?: boolean;
    phoneNumber?: boolean;
    regisredAddress?: boolean;
    brNumber?: boolean;
    tinNumber?: boolean;
    createdAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
}, ExtArgs["result"]["company"]>;
export type CompanySelectScalar = {
    id?: boolean;
    leagalName?: boolean;
    shortCode?: boolean;
    phoneNumber?: boolean;
    regisredAddress?: boolean;
    brNumber?: boolean;
    tinNumber?: boolean;
    createdAt?: boolean;
    createdById?: boolean;
    updatedById?: boolean;
};
export type CompanyOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leagalName" | "shortCode" | "phoneNumber" | "regisredAddress" | "brNumber" | "tinNumber" | "createdAt" | "createdById" | "updatedById", ExtArgs["result"]["company"]>;
export type CompanyInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
};
export type CompanyIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
};
export type CompanyIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    updatedBy?: boolean | Prisma.Company$updatedByArgs<ExtArgs>;
};
export type $CompanyPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Company";
    objects: {
        createdBy: Prisma.$UserPayload<ExtArgs>;
        updatedBy: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        leagalName: string;
        shortCode: string;
        phoneNumber: string;
        regisredAddress: string;
        brNumber: string;
        tinNumber: string;
        createdAt: Date;
        createdById: number;
        updatedById: number | null;
    }, ExtArgs["result"]["company"]>;
    composites: {};
};
export type CompanyGetPayload<S extends boolean | null | undefined | CompanyDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CompanyPayload, S>;
export type CompanyCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CompanyCountAggregateInputType | true;
};
export interface CompanyDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Company'];
        meta: {
            name: 'Company';
        };
    };
    findUnique<T extends CompanyFindUniqueArgs>(args: Prisma.SelectSubset<T, CompanyFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CompanyFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CompanyFindFirstArgs>(args?: Prisma.SelectSubset<T, CompanyFindFirstArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CompanyFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CompanyFindManyArgs>(args?: Prisma.SelectSubset<T, CompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CompanyCreateArgs>(args: Prisma.SelectSubset<T, CompanyCreateArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CompanyCreateManyArgs>(args?: Prisma.SelectSubset<T, CompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CompanyCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CompanyDeleteArgs>(args: Prisma.SelectSubset<T, CompanyDeleteArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CompanyUpdateArgs>(args: Prisma.SelectSubset<T, CompanyUpdateArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CompanyDeleteManyArgs>(args?: Prisma.SelectSubset<T, CompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CompanyUpdateManyArgs>(args: Prisma.SelectSubset<T, CompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CompanyUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CompanyUpsertArgs>(args: Prisma.SelectSubset<T, CompanyUpsertArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CompanyCountArgs>(args?: Prisma.Subset<T, CompanyCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CompanyCountAggregateOutputType> : number>;
    aggregate<T extends CompanyAggregateArgs>(args: Prisma.Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>;
    groupBy<T extends CompanyGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CompanyGroupByArgs['orderBy'];
    } : {
        orderBy?: CompanyGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CompanyFieldRefs;
}
export interface Prisma__CompanyClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    createdBy<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    updatedBy<T extends Prisma.Company$updatedByArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Company$updatedByArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CompanyFieldRefs {
    readonly id: Prisma.FieldRef<"Company", 'Int'>;
    readonly leagalName: Prisma.FieldRef<"Company", 'String'>;
    readonly shortCode: Prisma.FieldRef<"Company", 'String'>;
    readonly phoneNumber: Prisma.FieldRef<"Company", 'String'>;
    readonly regisredAddress: Prisma.FieldRef<"Company", 'String'>;
    readonly brNumber: Prisma.FieldRef<"Company", 'String'>;
    readonly tinNumber: Prisma.FieldRef<"Company", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Company", 'DateTime'>;
    readonly createdById: Prisma.FieldRef<"Company", 'Int'>;
    readonly updatedById: Prisma.FieldRef<"Company", 'Int'>;
}
export type CompanyFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where: Prisma.CompanyWhereUniqueInput;
};
export type CompanyFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where: Prisma.CompanyWhereUniqueInput;
};
export type CompanyFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where?: Prisma.CompanyWhereInput;
    orderBy?: Prisma.CompanyOrderByWithRelationInput | Prisma.CompanyOrderByWithRelationInput[];
    cursor?: Prisma.CompanyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompanyScalarFieldEnum | Prisma.CompanyScalarFieldEnum[];
};
export type CompanyFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where?: Prisma.CompanyWhereInput;
    orderBy?: Prisma.CompanyOrderByWithRelationInput | Prisma.CompanyOrderByWithRelationInput[];
    cursor?: Prisma.CompanyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompanyScalarFieldEnum | Prisma.CompanyScalarFieldEnum[];
};
export type CompanyFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where?: Prisma.CompanyWhereInput;
    orderBy?: Prisma.CompanyOrderByWithRelationInput | Prisma.CompanyOrderByWithRelationInput[];
    cursor?: Prisma.CompanyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CompanyScalarFieldEnum | Prisma.CompanyScalarFieldEnum[];
};
export type CompanyCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompanyCreateInput, Prisma.CompanyUncheckedCreateInput>;
};
export type CompanyCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CompanyCreateManyInput | Prisma.CompanyCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CompanyCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    data: Prisma.CompanyCreateManyInput | Prisma.CompanyCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CompanyIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CompanyUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompanyUpdateInput, Prisma.CompanyUncheckedUpdateInput>;
    where: Prisma.CompanyWhereUniqueInput;
};
export type CompanyUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CompanyUpdateManyMutationInput, Prisma.CompanyUncheckedUpdateManyInput>;
    where?: Prisma.CompanyWhereInput;
    limit?: number;
};
export type CompanyUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CompanyUpdateManyMutationInput, Prisma.CompanyUncheckedUpdateManyInput>;
    where?: Prisma.CompanyWhereInput;
    limit?: number;
    include?: Prisma.CompanyIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CompanyUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where: Prisma.CompanyWhereUniqueInput;
    create: Prisma.XOR<Prisma.CompanyCreateInput, Prisma.CompanyUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CompanyUpdateInput, Prisma.CompanyUncheckedUpdateInput>;
};
export type CompanyDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
    where: Prisma.CompanyWhereUniqueInput;
};
export type CompanyDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CompanyWhereInput;
    limit?: number;
};
export type Company$updatedByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type CompanyDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CompanySelect<ExtArgs> | null;
    omit?: Prisma.CompanyOmit<ExtArgs> | null;
    include?: Prisma.CompanyInclude<ExtArgs> | null;
};
