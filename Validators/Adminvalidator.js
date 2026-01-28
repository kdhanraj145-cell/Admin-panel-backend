import {body} from "express-validator"

export const adminvalidator=[
        body("name")
        .notEmpty().withMessage("Name is required")
        .length({min:3}).withMessage("Name must be at least 3 characters"),
        body("password")
        .notEmpty().withMessage("password is required")
        .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/).withMessage("Please enter a valid email"),
        body("email")
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please enter a valid email")
]