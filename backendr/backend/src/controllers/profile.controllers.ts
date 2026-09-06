import {
  Response,
  NextFunction,
} from "express";

import {
  AuthRequest,
} from "../middlewares/auth.middlewares";

import {
  getProfile,
  updateProfile,
} from "../services/profile.services";


// ==========================================
// GET PROFILE
// ==========================================

export const getProfileController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {

  try {

    if (!req.user) {

      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });

    }


    const profile =
      await getProfile(req.user.id);


    return res.status(200).json({

      success: true,

      profile,

    });

  } catch (error) {

    next(error);

  }
};


// ==========================================
// UPDATE PROFILE
// ==========================================

export const updateProfileController = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {

  try {

    if (!req.user) {

      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });

    }


    const profile =
      await updateProfile(
        req.user.id,
        req.body
      );


    return res.status(200).json({

      success: true,

      message: "Profile updated successfully",

      profile,

    });

  } catch (error) {

    next(error);

  }
};