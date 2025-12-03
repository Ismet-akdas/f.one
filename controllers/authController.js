const {createUser, findUserByEmail} = require('../services/service');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


async function loginUser(req, res) {
    
    const { username, password ,email} = req.body;
    
    const usernew=await findUserByEmail(email);
    const token = signtoken(usernew);
    const ismatch= await bcrypt.compare(password,usernew.password);
    if(!ismatch){
        return res.status(400).json({message: "geçersiz şifre"})
    }

    if(!usernew){
        return res.status(400).json({message: 'Kullanıcı bulunamadı'});
    }

    if(usernew.password !== password){
        return res.status(400).json({message: "geçersiz şifre"})
    }
    
    else{ return res.status(200).json({message: "giriş başarılı",token})}

}




async function registerUser(req, res) {

    const { username, password ,email} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const  existuser = await findUserByEmail(email)
  if(existuser){
        return res.status(400).json({message: 'Bu email zaten kayıtlı'});
}
    const newUser = await createUser({ username, password:hashedPassword , email})
    return res.status(201).json({message: 'Kullanıcı başarıyla oluşturuldu', user: newUser});

}


function signtoken(user){
    return jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET,{expiresIn:'1h'});
}

module.exports = {loginUser,registerUser};