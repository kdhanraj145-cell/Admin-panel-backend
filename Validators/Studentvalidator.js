import {body} from "express-validator"

export const studentValidation=[
    body("name")
    .notEmpty().withMessage("name is required")
    .length({min:3}).withMessage("Name must be at least 3 characters"),
    body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format"),
    body("cource")
    .notEmpty().withMessage("Course is required")
]