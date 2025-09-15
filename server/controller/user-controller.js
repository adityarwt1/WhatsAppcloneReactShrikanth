import User from "../model/User.js";

export const addUser = async (request, response) => {
  try {
    const userData = request.body.user;
    
    if (!userData || !userData.sub) {
      return response.status(400).json({ error: "User data with sub field is required" });
    }

    let exist = await User.findOne({ sub: userData.sub });

    if (exist) {
      response.status(200).json({ message: "User already exists", user: exist });
      return;
    }

    const newUser = new User(userData);
    await newUser.save();
    response.status(200).json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Error adding user:", error);
    response.status(500).json(error);
  }
};

export const getUsers = async (request, response) => {
  try {
    const users = await User.find({});
    response.status(200).json(users);
  } catch (error) {
    console.error("Error getting users:", error);
    response.status(500).json(error);
  }
};
