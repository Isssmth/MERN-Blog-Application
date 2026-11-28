import multer from "multer" // for image handling. actual file is stored in  local system , path stored in db ig

const storage = multer.diskStorage({
    destination : (req,file,cb)=> {
        return cb(null,"./uploads")

    },
    filename: (req,file,cb)=> {
        return cb(null,Date.now()+"-"+file.originalname)

    }
})

const upload = multer({storage})
export default upload