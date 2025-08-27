import { User } from "../models/userModel.js"
import brcypt, { hash } from "bcrypt"
import httpStatus from "http-status"
import crypto from "crypto"


const login = async (req, res) => {

    const { userName, password } = req.body;

    if (!userName || !password) {
        return res.status(httpStatus.NOT_FOUND).json({ "message": "User not found" });
    }

    try {
        const user =await User.findOne({userName});

        if(brcypt.compare(password,user.password)){
            let token = crypto.randomBytes(20).toString("hex");

            user.token= token;
            await user.save();

            res.status(httpStatus.OK).json({"token":token})
        }


    } catch (error) {
        return res.status(500).json({"message":`something went wrong ${error}`})
    }
}


const register = async (req, res) => {
    const { name, userName, password, token } = req.body;

    const existingUser = await User.findOne({ userName });

    try {
        if (existingUser) {
            return res.status(httpStatus.FOUND).json({ "message": "userName is already exist" })
        }

        const hashedpassword = await brcypt.hash(password, 10);


        const newUser = new User({

            name: name,
            userName: userName,
            password: hashedpassword,
            token: token
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({ "message": "user registerd successfully" });
    } catch (error) {

        res.json({ "message": `something went wrong ${error}` });
    }
}


export { register, login}
