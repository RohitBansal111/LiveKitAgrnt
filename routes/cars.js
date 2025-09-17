const express = require('express');
const router = express.Router();

// Sample car data (you can replace this with your actual data source)
const sampleCars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    color: 'Silver',
    price: 28000,
    mileage: 15000,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    engine: '2.5L 4-Cylinder',
    features: ['Bluetooth', 'Backup Camera', 'Lane Departure Warning'],
    image: 'https://example.com/toyota-camry.jpg',
    status: 'Available'
  },
  {
    id: 2,
    make: 'Honda',
    model: 'Civic',
    year: 2022,
    color: 'White',
    price: 25000,
    mileage: 22000,
    fuelType: 'Gasoline',
    transmission: 'CVT',
    engine: '1.5L Turbo 4-Cylinder',
    features: ['Apple CarPlay', 'Android Auto', 'Honda Sensing'],
    image: 'https://example.com/honda-civic.jpg',
    status: 'Available'
  },
  {
    id: 3,
    make: 'BMW',
    model: 'X5',
    year: 2023,
    color: 'Black',
    price: 65000,
    mileage: 8000,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    engine: '3.0L Turbo 6-Cylinder',
    features: ['Navigation', 'Leather Seats', 'Panoramic Sunroof', 'Premium Audio'],
    image: 'https://example.com/bmw-x5.jpg',
    status: 'Sold'
  }
];

// Get all cars
router.get('/', (req, res) => {
  try {
    const { make, model, year, minPrice, maxPrice, status } = req.query;
    
    let filteredCars = [...sampleCars];
    
    // Apply filters
    if (make) {
      filteredCars = filteredCars.filter(car => 
        car.make.toLowerCase().includes(make.toLowerCase())
      );
    }
    
    if (model) {
      filteredCars = filteredCars.filter(car => 
        car.model.toLowerCase().includes(model.toLowerCase())
      );
    }
    
    if (year) {
      filteredCars = filteredCars.filter(car => car.year === parseInt(year));
    }
    
    if (minPrice) {
      filteredCars = filteredCars.filter(car => car.price >= parseInt(minPrice));
    }
    
    if (maxPrice) {
      filteredCars = filteredCars.filter(car => car.price <= parseInt(maxPrice));
    }
    
    if (status) {
      filteredCars = filteredCars.filter(car => 
        car.status.toLowerCase() === status.toLowerCase()
      );
    }
    
    res.json({
      success: true,
      data: {
        cars: filteredCars,
        total: filteredCars.length,
        filters: {
          make: make || null,
          model: model || null,
          year: year || null,
          minPrice: minPrice || null,
          maxPrice: maxPrice || null,
          status: status || null
        }
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cars',
      error: error.message
    });
  }
});

// Get car by ID
router.get('/:id', (req, res) => {
  try {
    const carId = parseInt(req.params.id);
    
    if (isNaN(carId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid car ID'
      });
    }
    
    const car = sampleCars.find(c => c.id === carId);
    
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }
    
    res.json({
      success: true,
      data: car
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch car details',
      error: error.message
    });
  }
});

// Get cars by make
router.get('/make/:make', (req, res) => {
  try {
    const { make } = req.params;
    
    const carsByMake = sampleCars.filter(car => 
      car.make.toLowerCase() === make.toLowerCase()
    );
    
    if (carsByMake.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No cars found for make: ${make}`
      });
    }
    
    res.json({
      success: true,
      data: {
        make: make,
        cars: carsByMake,
        count: carsByMake.length
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cars by make',
      error: error.message
    });
  }
});

// Get cars by year range
router.get('/year/:startYear/:endYear', (req, res) => {
  try {
    const startYear = parseInt(req.params.startYear);
    const endYear = parseInt(req.params.endYear);
    
    if (isNaN(startYear) || isNaN(endYear)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid year range'
      });
    }
    
    const carsInRange = sampleCars.filter(car => 
      car.year >= startYear && car.year <= endYear
    );
    
    res.json({
      success: true,
      data: {
        yearRange: `${startYear}-${endYear}`,
        cars: carsInRange,
        count: carsInRange.length
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cars by year range',
      error: error.message
    });
  }
});

// Get available cars only
router.get('/available', (req, res) => {
  try {
    const availableCars = sampleCars.filter(car => 
      car.status.toLowerCase() === 'available'
    );
    
    res.json({
      success: true,
      data: {
        cars: availableCars,
        count: availableCars.length
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch available cars',
      error: error.message
    });
  }
});

module.exports = router;
