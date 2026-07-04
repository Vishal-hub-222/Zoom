import { User } from "../moduls/userModel.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import httpStatus from "http-status";

const Login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const userexist = await User.findOne({ username });

        if (!userexist) {
            return res.status(httpStatus.NOT_FOUND).json({
                message: "User does not exist"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            userexist.password
        );

        if (!isPasswordValid) {
            return res.status(httpStatus.UNAUTHORIZED).json({
                message: "Invalid password"
            });
        }

        const token = crypto.randomBytes(20).toString("hex");

        userexist.token = token;
        await userexist.save();

        return res.status(httpStatus.OK).json({
            success: true,
            message: "Login successful",
            token
        });

    } catch (error) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

const register = async (req, res) => {
    try {
        const { name, username, password } = req.body;

        const userexist = await User.findOne({ username });

        if (userexist) {
            return res.status(httpStatus.BAD_REQUEST).json({
                message: "Username already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            username,
            password: hashedPassword
        });

        await user.save();

        return res.status(httpStatus.CREATED).json({
            success: true,
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            message: "Internal server error"
        });
    }
};

const getUserHistory = async(req,res)=>{
    const {token} = req.query;
    try{
        const user = await User.findOne({token:token});
        const meetings = await Meeting.find({user_id:user.username})
        req.json(meetings)
    
    }catch(e){
        res.json({message:`something went wrong ${e}`})
    }
}

const addToHistory = async(req,res)=>{
    const{token , meeting_code} = req.body;
    try{
        const user=await User.findOne({token : token});
        const newMeeting=new Meeting({
            user_id : user.username,
            meetingCode:meeting_code
        })
        await newMeeting.save()
        res.status(httpStatus.CREATED).json({message:"Added code to history"})
    }catch(e){
        res.json({message:`Something went wrong ${e}`})
    }
}

export { register, Login ,getUserHistory,addToHistory};