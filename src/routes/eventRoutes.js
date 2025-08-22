import express from 'express';

import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getMyCreatedEvents,
  getMyRegisteredEvents
} from '../controllers/eventController.js';

import { protect, authorizeRoles } from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/',protect, authorizeRoles('organizer', 'admin') ,createEvent);
router.get('/', getEvents);
router.get('/:id', getEventById);
router.put('/:id', protect, authorizeRoles('organizer', 'admin'), updateEvent);
router.delete('/:id', protect, authorizeRoles('organizer', 'admin'), deleteEvent);
router.post('/:id/register',protect, authorizeRoles('student'), registerForEvent);
router.get('/mine/created', protect, authorizeRoles('organizer', 'admin'), getMyCreatedEvents);
router.get('/mine/registered', protect, authorizeRoles('student'), getMyRegisteredEvents);

export default router;