import express from 'express';
import {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  searchContacts
} from '../controllers/contactController.js';
import { contactValidation, updateContactValidation } from '../utility/validators.js';
import validate from '../middleware/validation.js';
import authentication from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication middleware to all routes
router.use(authentication);

router.get('/search', searchContacts);
router.route('/')
  .get(getContacts)
  .post(contactValidation, validate, createContact);

router.route('/:id')
  .get(getContactById)
  .put(updateContactValidation, validate, updateContact)
  .delete(deleteContact);

export default router;
