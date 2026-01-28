import {body} from "express-validator"

export const employeevalidation=[
    body("name")
    .notEmpty().withMessage("Name is required")
    .length({min:3}).withMessage("Name must be at least 3 characters"),
    body("email")
    .notEmpty().withMessage("email is required")
    .isEmail().withMessage("Please enter a valid email"),
    body("")
    .notEmpty().withMessage("Role is required")
]