const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true,
        maxlength: [100, 'Product name cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price'],
        min: [0, 'Price cannot be negative']
    },
    originalPrice: {
        type: Number,
        min: [0, 'Original price cannot be negative']
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        enum: ['vegetables', 'fruits', 'dairy', 'grains', 'herbs', 'seeds', 'other']
    },
    images: [{
        url: String,
        alt: String
    }],
    farmName: {
        type: String,
        required: [true, 'Please add a farm name'],
        trim: true
    },
    farmer: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    rating: {
        type: Number,
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot be more than 5'],
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    },
    isOrganic: {
        type: Boolean,
        default: false
    },
    stock: {
        type: Number,
        required: [true, 'Please add stock quantity'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    unit: {
        type: String,
        required: [true, 'Please add a unit'],
        enum: ['kg', 'g', 'lb', 'piece', 'pack', 'bunch', 'dozen', 'liter', 'ml']
    },
    tags: [String],
    isActive: {
        type: Boolean,
        default: true
    },
    harvestDate: {
        type: Date
    },
    expiryDate: {
        type: Date
    }
}, {
    timestamps: true
});

// Create index for search functionality
productSchema.index({ name: 'text', description: 'text', farmName: 'text' });

// Virtual for average rating (if you want to calculate it)
productSchema.virtual('averageRating').get(function() {
    if (this.numReviews === 0) return 0;
    return this.rating / this.numReviews;
});

module.exports = mongoose.model('Product', productSchema);