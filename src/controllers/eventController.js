import Event from '../models/Event.js';

// Create event
// POST /api/events
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    const event = new Event({
      title,
      description,
      date,
      location,
      organizer: req.user.id,
    });

    const savedEvent = await event.save();

    res.status(201).json({
      message: 'Event created successfully',
      event: savedEvent, // return full event with _id
    });
  } catch (err) {
    console.error('Event create error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all events
// GET /api/events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate('organizer', 'name email role')
      .populate('attendees', 'name email');

    res.json(events);
  } catch (err) {
    console.error('Events error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get event by ID
// GET /api/events/:id
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name email role')
      .populate('attendees', 'name email');

    if (!event) return res.status(404).json({ message: 'Event not found' });

    res.json(event);
  } catch (err) {
    console.error('Get one event error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update event
// PUT /api/events/:id
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Only organizer or admin can update
    if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, date, location } = req.body;

    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.location = location || event.location;

    const updatedEvent = await event.save();

    res.json({ message: 'Event updated successfully', event: updatedEvent });
  } catch (err) {
    console.error('Event update error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete event
// DELETE /api/events/:id
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    console.error('Delete event error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Register for event
// POST /api/events/:id/register
export const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.attendees.includes(req.user.id)) {
      return res.status(403).json({ message: 'Already registered' });
    }

    event.attendees.push(req.user.id);
    await event.save();

    res.json({ message: 'Registered successfully', event });
  } catch (err) {
    console.error('Register Event error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get my created events
// GET /api/events/mine/created
export const getMyCreatedEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id });
    res.status(200).json(events);
  } catch (err) {
    console.error('Get my Events error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get my registered events
// GET /api/events/registered
export const getMyRegisteredEvents = async (req, res) => {
  try {
    const events = await Event.find({ attendees: req.user._id });
    res.status(200).json(events);
  } catch (err) {
    console.error('Get my registered events error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
