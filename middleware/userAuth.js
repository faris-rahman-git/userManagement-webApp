const checkSession = (req, res, next) => {
  if (req.session.user) {
    return next();
  }
  res.redirect("/login");
};

const isLogin = (req,res,next)=>{
    if(req.session.user){
        return res.redirect("/");
    }
    return next();
}

module.exports = { checkSession, isLogin};