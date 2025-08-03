import { getAllUsersFromDb, getUserByIdFromDb,getUserByEmailFromDb, createUserInDb, updateUserInDb, deleteUserFromDb, searchUsersInDb, loginUserFromDb } from '../models/userModel.js';
import { generateToken } from '../utils/jwtHelper.js';
import userCache from '../utils/cache.js';

// Login user
export const userLogin = (req,res) => {
    const {email,password} = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    loginUserFromDb(email, password)
    .then(user => {
      if (user) {
        const token = generateToken(user);
        res.status(200).json({ message: 'Login successful',token });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
    })
    .catch(error => res.status(500).json({ message: error.message }));
};


// Get all users
export const getAllUsers = (req, res) => {
  const cacheKey = 'all_users';
  const cachedData = userCache.get(cacheKey);

  if (cachedData) {
    // If cache hit, return cached data
    return res.status(200).json({ users: cachedData });
  } else {  
  getAllUsersFromDb()
    .then(users =>{
        userCache.set(cacheKey, users); // Store data in cache
        res.status(200).json({ users });
    })
    .catch(error => res.status(500).json({ message: error.message }));
  }  
};

// Get specified user by ID
export const getSpecifiedUser = (req, res) => {
  const { id } = req.params;
  getUserByIdFromDb(id)
    .then(user => {
      if (user) {
        res.status(200).json({ user });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    })
    .catch(error => res.status(500).json({ message: error.message }));
};

// Create a new user
export const createNewUser = (req,res) => {
    const {name,email,password} = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields (name, email, password) are required' });
    }

    getUserByEmailFromDb(email)
    .then(user => {
      if (user) {
        res.status(409).json({ message:"User with this email already exists." });
      }
    })
    .catch(error => res.status(500).json({ message: error.message }));

    createUserInDb(name, email, password)
    .then(user => res.status(201).json({ message: 'User created successfully', user }))
    .catch(error => res.status(500).json({ message: error.message }));
};

// Update an existing user
export const updateUser = (req,res) => {
    const {id} = req.params;
    const {name,email,password} = req.body;

    if (!name && !email && !password) {
        return res.status(400).json({ message: 'At least one field (name, email, or password) is required to update' });
    }

    updateUserInDb(id, name, email, password)
    .then(user => {
      if (user) {
        res.status(200).json({ message: 'User updated successfully' });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    })
    .catch(error => res.status(500).json({ message: error.message }));
};

// Delete a user
export const deleteUser = (req, res) => {
  const { id } = req.params;
  deleteUserFromDb(id)
    .then(() => res.status(200).json({ message: 'User deleted successfully' }))
    .catch(error => res.status(500).json({ message: error.message }));
};

// Search users by name
export const searchUsers = (req,res) => {
    const {name} = req.query;

    if (!name) {
        return res.status(400).json({ message: 'Search query parameter (name) is required' });
    }

    searchUsersInDb(name)
    .then(users => res.status(200).json({ users }))
    .catch(error => res.status(500).json({ message: error.message }));
};