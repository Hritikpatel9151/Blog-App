import {Request,Response,NextFunction} from "express";
import { verifyToken } from "../utils/token";

export interface AuthRequest extends Request{
    user?:{userId:string,role?:string}
}

type Controller = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;
export const authMiddleware=async(req:AuthRequest,res:Response,next:NextFunction)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader){
        res.status(401).json({message:"Unauthorized"});
    }
    const token = authHeader?.split(" ")[1];
    try{
      const decoded =await verifyToken(token!) ;
      req.user=decoded as unknown as {userId:string,role?:string};
      console.log("decoded",decoded);
      next();
    }catch(err){
        res.status(401).json({message:"Unauthorized"});
        return;
    }
};

export const adminMiddleware=(req:AuthRequest,res:Response,next:NextFunction)=>{
    if(req.user?.role!=="admin"){
        return res.status(403).json({message:"Forbidden"});
    }
    next();
};

export const authorize =
  (...roles: string[]) =>
  (req: AuthRequest, res: Response, next: NextFunction):any => {
    if (!req.user || !roles.includes(req.user.role || "user")) {
      return res
        .status(403)
        .json({ message: "Access Denied: Insufficient Permissions" });
    }
    next();
  };
