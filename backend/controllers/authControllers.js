import db from '../config/db.js'

export const register = (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "please All fields are required",
            })
        }
        const query = "SELECT * FROM users WHERE Email = ?"
        db.query(query, [email], (err, result) => {
            if (err) {
                return res.status(400).json({
                    sucess: false,
                    Error: err
                })
            }
            if (result.length === 0) {
                const query = "INSERT INTO users (UserName,Email,password) VALUES (?,?,?)";
                db.query(query, [name, email, password], (err, result) => {
                    if (err) {
                        return res.status(400).json({
                            sucess: false,
                            error: err
                        })
                    }
                    req.session.user = {
                        id: result[0].UserId,
                        username: result[0].UserName
                    }
                    res.status(201).json({
                        sucess: true,
                        message: "MICH LOVES YOU MN teacher",
                        User: req.session.user
                    })
                })
            }
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "system error",
            data: error
        })
    }
}

export const login = (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                sucess: false,
                message: "fillin the required fields"
            })
        }

        const query = "SELECT * FROM Users WHERE Email= ?";
        db.query(query, [email], (err, result) => {

            if (err) {
                return res.status(400).json({
                    sucess: false,
                    Error: err
                })
            }
            if (result.length === 0) {
                return res.status(400).json
                    ({
                        sucess: false,
                        message: "please register,  email doesnt exist"
                    })
            }
            if (result.length !== 0) {
                const match = result[0].Password == password
                // console.log(result)
                if (!match) {
                    return res.status(400).json({
                        sucess: false,
                        message: "password not correct"
                    })
                }

                req.session.user = {
                    id: result[0].UserId,
                    username: result[0].UserName
                }
                res.status(200).json({
                    success: true,
                    message: "you are in",
                    User: req.session.user
                })



            }
        })



    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "system error",
            data: error
        })
    }
}