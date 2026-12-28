import { UserModel } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

interface UpdateProfileData {
  name?: string;
  email?: string;
}

const toPublicUser = (user: {
  _id: unknown;
  name: string;
  email: string;
  role: string;
  createdAt?: Date;
  updatedAt?: Date;
}) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const getProfile = async (userId: string) => {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return toPublicUser(user);
};

const updateProfile = async (userId: string, data: UpdateProfileData) => {
  if (data.email) {
    const existing = await UserModel.findOne({
      email: data.email,
      _id: { $ne: userId },
    });
    if (existing) {
      throw new ApiError(409, "Email already in use");
    }
  }

  const user = await UserModel.findByIdAndUpdate(
    userId,
    { $set: data },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return toPublicUser(user);
};

export default { getProfile, updateProfile };
