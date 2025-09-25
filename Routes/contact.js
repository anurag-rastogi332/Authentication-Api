import express from 'express'
import { deleteContactById, getAllContact, getContactById, newContact, updateContactById } from '../Controllers/contact.js';
const router = express.Router();
import { isAuthenticated } from '../Middlewares/Auth.js';






router.post('/New', isAuthenticated, newContact)

//get all contact
router.get('/', isAuthenticated, (getAllContact))

router.get('/:id', isAuthenticated, getContactById)
//update contact by if

//delete contact by id

router.delete('/:id', isAuthenticated, deleteContactById);

router.put('/:id', isAuthenticated, updateContactById)

export default router;
