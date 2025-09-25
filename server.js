import express from 'express'
import mongoose from 'mongoose';
import { register, login } from './Controllers/user.js'
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js'
import { Contact } from './Models/Contact.js';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ Message: "this is home route" });
})

app.use('/api/user', userRouter);
app.use('/api/user', login);

app.use('/api/contact', contactRouter);


mongoose.connect("mongodb+srv://rastogireena5:I4JjRlgKh81QxJcI@cluster0.tfkfpqd.mongodb.net/", {
    dbName: "contact-api",
}).then(() => console.log("mongodb connected")).catch((err) => console.log(err));


const port = 3000;
app.listen(port, () => {
    console.log(`server is running on port ${port}`);

})