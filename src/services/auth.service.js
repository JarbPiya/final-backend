import { createError } from "../utils/create-error.js";
import { hashService } from "./hash.service.js";
import { jwtService } from "./jwt.service.js";
import { userService } from "./user.service.js";

export const authService = {};

authService.register = async (input) => {
  //hash password
  const hash = await hashService.hash(input.passwordHash);
  //insert new user
  await userService.create({ email: input.email, passwordHash: hash });
};

authService.login = async (email, passwordHash) => {
  //find user by email
  const user = await userService.findByEmail(email);
  if (!user) {
    createError(401, "Invalid email or password");
  }
  //compare password
  const isMatch = await hashService.compare(passwordHash, user.password);
  if (!isMatch) {
    createError(401, "Invalid email or passwordHash");
  }
  //gen access token
  const access_token = jwtService.sign({
    sub: user.id,
    email: user.email,
  });

  const { passwordHash: _, ...userWithoutPassword } = user;

  //return access token, user object
  return { access_token, user: userWithoutPassword };
};
