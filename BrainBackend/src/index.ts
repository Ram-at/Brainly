import "dotenv/config";
import express from "express";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { userModel } from "./models/userSchema.js";
import mongoose, { Mongoose } from "mongoose";
import jwt from "jsonwebtoken";
import { userMiddleware } from "./middleware/userMiddleware.js";
import { ContentModel } from "./models/contentSchema.js";
import { LinkModel } from "./models/LinkSchema.js";
import cors from "cors";

// Adjust path based on your project

const app = express();
app.use(express.json());
app.use(cors());

// Signup route
app.post("/api/v1/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new userModel({
      username,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/api/v1/signin", async (req, res) => {
  const { username, password } = req.body;

  // Check required fields
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  // Find user
  const user = await userModel.findOne({ username });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  try {
    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }
    const token = jwt.sign({ id: user._id }, "1234", {
      expiresIn: "1h",
    });

    return res
      .status(200)
      .json({ message: "User logged in successfully", token: token });
  } catch (error) {
    console.error("Signin error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});
app.post("/api/v1/content", userMiddleware, async (req, res) => {


  const { link, type, title } = req.body;
  
  if (!link || !type || !title) {
    return res.json({
      message: "All fields are required ",
    });
  }
  const content = new ContentModel({
    link,
    type,
    title,
    userId: req.userId,
  });
  await content.save();
  return res.json({
    message: "Content saved successfully",
  });
});
app.get("/api/v1/content", userMiddleware, async (req, res) => {
  const UserContent = await ContentModel.find({ userId: req.userId }).populate(
    "userId",
    "username"
  );

  return res.json({
    message: UserContent,
  });
});
app.delete("/api/v1/content", userMiddleware, async (req, res) => {
  const { deleteId } = req.body;
  const userId = req.userId;
  const deleteContent = await ContentModel.findOneAndDelete({
    _id: deleteId,
    userId: userId,
  });
  res.json({
    message: "User Content deleted successfully",
  });
});
function generateShareHash(): string {
  return crypto.randomBytes(10).toString("hex");
}

app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
  //share is checking whether we have to delete the user or to save the user
  //share is true means save and share is false means delete the share
  const share = req.body.share;
  try {
    const userId = req.userId;
    if (!userId) {
      return res.json({
        message: "Unauthorized user",
      });
    }
    if (share) {
      const existingLink = await LinkModel.findOne({
        userId: userId,
      });
      if (existingLink) {
        return res.json({
          message: "Link is already shared",
          Link: `http:localhost:8080/api/v1/brain/${existingLink.hash}`,
        });
      }
      const hash = generateShareHash();
      const newLink = await LinkModel.create({
        hash,
        userId: userId,
      });
      return res.json({
        message: "Link created successfully",
        ShareLink: `http:localhost:8080/api/v1/brain/${hash}`,
      });
    } else {
      await LinkModel.deleteOne({
        userId: userId,
      });
      return res.json({
        message: "Link deleted Successfully",
      });
    }
  } catch (error) {
    console.error("Error creating share link:", error);
    return res.status(500).json({ message: "Server error" });
  }
});
app.get("/api/v1/brain/:shareLink", async (req, res) => {
  const { shareLink } = req.params;
  try {
    const link = await LinkModel.findOne({ hash: shareLink });
    if (!link) {
      return res.json({
        message: "Link not found or expired",
      });
    }
    const content = await ContentModel.find({ userId: link.userId }).populate(
      "userId",
      "username"
    );
    return res.json({
      message: content,
      success: true,
    });
  } catch (err) {
    return res.json({
      message: "Something went wrong",
    });
  }
});

app.listen(8080, () => {
  mongoose
    .connect(process.env.MONGO_URL || "mongodb://localhost:27017/brainly")
    .then(() => {
      console.log(`Database is connected `);
    });
});
