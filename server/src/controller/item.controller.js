import Item from '../models/item.model.js';
import cloudinary from '../config/cloudinary.js';

export const createItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      status,
      images = [],
      latitude,
      longitude,
    } = req.body;

    if (
      !title ||
      !category ||
      !status ||
      latitude == null ||
      longitude == null
    ) {
      return res.status(400).json({
        message: 'Missing required fields',
      });
    }

    if (!['lost', 'found'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid item status',
      });
    }

    const uploadedImageUrls = [];
    for (const image of images) {
      try {
        if (image.startsWith('data:image')) {
          const uploadResult = await cloudinary.uploader.upload(image, {
            folder: 'bringmeback',
            resource_type: 'image',
          });
          uploadedImageUrls.push(uploadResult.secure_url);
        } else {
          uploadedImageUrls.push(image);
        }
      } catch (uploadError) {
        console.error('Error uploading image to Cloudinary:', uploadError);
      }
    }

    if (uploadedImageUrls.length === 0) {
      return res.status(400).json({
        message: 'Failed to upload images',
      });
    }

    const item = await Item.create({
      title,
      description,
      category,
      status,
      images: uploadedImageUrls,
      reportedBy: req.user._id,
      location: {
        type: 'Point',
        coordinates: [Number(longitude), Number(latitude)],
      },
      lostDate: status === 'lost' ? new Date() : null,
      foundDate: status === 'found' ? new Date() : null,
    });

    res.status(201).json({
      message: 'Item reported successfully',
      item,
    });
  } catch (err) {
    console.error('Create Item Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getAllItems = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const items = await Item.find()
      .populate('reportedBy', 'username email avatarUrl')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    res.status(200).json({
      message: 'Items fetched successfully',
      items,
    });
  } catch (err) {
    console.error('Get All Items Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getTotalItemsCount = async (req, res) => {
  try {
    const itemCount = await Item.countDocuments();
    res.status(200).json({
      message: 'Total items count fetched successfully',
      itemCount,
    });
  } catch (err) {
    console.error('Get Total Items Count Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getNearbyItems = async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        message: 'Latitude and longitude are required',
      });
    }

    const items = await Item.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [Number(lng), Number(lat)],
          },
          $maxDistance: Number(radius),
        },
      },
    }).populate('reportedBy', 'username email');

    res.status(200).json({
      message: 'Nearby items fetched successfully',
      items,
    });
  } catch (err) {
    console.error('Get Nearby Items Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};

export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate(
      'reportedBy',
      'username email avatarUrl'
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.status(200).json({ message: 'Item fetched successfully', item });
  } catch (err) {
    console.error('Get Item By Id Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const itemId = req.params.id;

    const item = await Item.findById(itemId);

    if (!item) {
      return res.status(404).json({
        message: 'Item not found',
      });
    }

    if (item.reportedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Unauthorized to delete this item',
      });
    }

    await item.deleteOne();

    res.status(200).json({
      message: 'Item deleted successfully',
    });
  } catch (err) {
    console.error('Delete Item Error:', err);
    res.status(500).json({
      message: 'Server error',
    });
  }
};
