import { Message } from "../models/message.model.js";
import { User } from "../models/user.model.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const currentUser = req.auth.userId;

    const users = await User.find({
      clerkId: { $ne: currentUser },
    });

    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const currentUser = req.auth.userId;
    const { id } = req.params;
    // console.log(id);
    // console.log(currentUser);
    
    
    const messages = await Message.find({
      $or: [
        { senderId: currentUser, recieverId: id },
        { senderId: id, recieverId: currentUser },
      ],
    }).sort({ createdAt: 1 });

    // console.log(messages);
    
    res.json(messages);
  } catch (error) {
    next(error);
  }
};
