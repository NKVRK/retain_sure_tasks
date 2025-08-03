import express from 'express';
import {getAllUsers,getSpecifiedUser,createNewUser,updateUser,deleteUser,searchUsers,userLogin} from '../controllers/userController.js';
import validateUserInfo from '../middlewares/validateUserInfo.js';
import protectRoute from '../middlewares/protectRoute.js';

const router = express.Router();

router.get('/',(req,res)=>{
    res.status(200).json({
        message:'User Management System',
    })
})

router.get('/users',protectRoute,getAllUsers);
router.get('/user/:id',protectRoute,getSpecifiedUser);
router.post('/users',validateUserInfo,createNewUser);
router.put('/user/:id',protectRoute,validateUserInfo,updateUser);
router.delete('/user/:id',protectRoute,deleteUser);
router.get('/search',searchUsers);
router.post('/login',validateUserInfo,userLogin);

export default router;