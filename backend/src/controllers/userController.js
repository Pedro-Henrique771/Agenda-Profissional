import User from "../model/User";
import bcrypt from "bcrypt";

const listarUsuarios = async (req, res) => {

}

const login = async (req, res) => {
    const { username, password } = req.body
    
    if(!user || !password)  {
        return res.status(400).json({ message: "Ambos os campos devem ser preenchidos" })
    }
    const user = await User.findOne({ username });
    
    if(!user) {
        return res.status(401).json({ message: "O campo de senha ou usuário está incorreto" })
    }
    const isMatch = bcrypt.compare(password, user.password);

    if(!isMatch) {
        return res.status(401).json({ message: "O campo de senha ou usuário está incorreto" })
    }

    const token = jwt.sign()

}