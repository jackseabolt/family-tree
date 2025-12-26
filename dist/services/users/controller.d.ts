import type { Request, Response } from "express";
export declare function postUser(req: Request<{
    username: string;
    password: string;
}>, res: Response<{
    message: string;
}>): Promise<Response<{
    message: string;
}, Record<string, any>>>;
//# sourceMappingURL=controller.d.ts.map