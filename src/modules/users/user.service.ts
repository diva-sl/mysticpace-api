import { User } from "./user.model";

export const getProfileService = async (id: string) => {
  return User.findById(id);
};

export const updateProfileService = async (id: string, payload: any) => {
  return User.findByIdAndUpdate(id, payload, {
    new: true,
  });
};
