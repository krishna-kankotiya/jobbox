import mongoose, { Document } from 'mongoose';
export interface IJob extends Document {
    recruiterId: mongoose.Types.ObjectId;
    title: string;
    location: string;
    salaryRange: string;
    description: string;
    closed: boolean;
}
declare const _default: mongoose.Model<IJob, {}, {}, {}, mongoose.Document<unknown, {}, IJob, {}, mongoose.DefaultSchemaOptions> & IJob & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IJob>;
export default _default;
//# sourceMappingURL=Job.d.ts.map