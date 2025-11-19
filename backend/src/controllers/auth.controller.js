import { User } from "../models/user.model.js";

export const authCallback = async (req, res, next) => {
  const { id, firstName, lastName, imageUrl } = req.body;

  try {
    let user = await User.findOne({ clerkId: id });

    if (!user) {
      user = await User.create({
        clerkId: id,
        fullName: `${firstName} ${lastName}`,
        imageUrl,
      });

      return res
        .status(201)
        .json({ message: "User created successfully", user });
    }
    console.log("new user", user);

    // IMPORTANT: If the user already exists, return them
    return res.status(200).json({ message: "User already exists", user });
  } catch (error) {
    console.log("Error in auth callback", error);
    next(error);
  }
};
