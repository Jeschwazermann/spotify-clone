import { User } from "../models/user.model.js";

export const authCallback = async (req, res, next) => {
  const { id, firstName, lastName, imageUrl } = req.body;
  try {
    const user = await User.findOne({ clerkId: id });

    if (!user) {
      const newUser = await User.create({
        clerkId: id,
        fullName: `${firstName} ${lastName}`,
        imageUrl,
      });

      res.status(201).json({ message: "user created successfully", newUser });
    }
  } catch (error) {
    console.log("Error in auth callback", error);
    next(error);
  }
};
