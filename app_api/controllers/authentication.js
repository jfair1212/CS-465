const mongoose = require('mongoose');
const User = require("../models/user");
const passport = require('passport');

const register = async(req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(404)
            .json({"message": "All fields required"});
    }

    const user = new User(
        {
            name: req.body.name,
            email: req.body.email,
            password: ''
        });
    user.setPassword(req.body.password);
    const q = await user.save();

    if(!q) {
        return res
            .status(404)
            .json(err);
    } else {
        const token = user.generateJWT();
        return res.status(200).json(token);
    }
};

const login = (req, res, next) => {
  // Validate that email and password were provided
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // Delegate authentication to Passport
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      // Error during authentication process
      return res.status(404).json(err);
    }

    if (user) {
      // Authentication succeeded – generate JWT and return it
      const token = user.generateJWT();
      return res.status(200).json({ token });
    } else {
      // Authentication failed – send error info
      return res.status(401).json(info);
    }

  })(req, res, next);
};


module.exports = {
    register,
    login
}