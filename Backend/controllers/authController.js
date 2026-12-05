import authService from "../services/authService.js";
import logger from "../utils/logger.js";

const register = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    // Validate that all fields are strings
      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        typeof confirmPassword !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }

      // Check required fields
      if (
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        !confirmPassword.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
    
    
    // Check required fields
    // if (!name || !email || !password || !confirmPassword) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "All fields are required",
    //   });
    // }

    
    // Validate name
    const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    if (!namePattern.test(name.trim())) {
      return res.status(400).json({
        success: false,
        message: "Name must contain only alphabetic characters",
      });
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const user = await authService.registerUser({
      name,
      email,
      password,
    });

    // req.log.info(
    //   { userId: user.id },
    //   "User registered successfully"
    // );

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

export default {
  register,
};