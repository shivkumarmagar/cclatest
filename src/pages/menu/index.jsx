import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);

  const menuCategories = [
    { id: 'all', name: 'All Items', icon: 'Grid' },
    { id: 'birthday', name: 'Birthday Cakes', icon: 'Gift' },
    { id: 'wedding', name: 'Wedding Cakes', icon: 'Heart' },
    { id: 'cupcakes', name: 'Cupcakes', icon: 'Coffee' },
    { id: 'bento', name: 'Bento Cakes', icon: 'Box' },
    { id: 'seasonal', name: 'Seasonal Specials', icon: 'Star' }
  ];

  const menuItems = [
    // Birthday Cakes
    {
      id: 1,
      name: "Classic Vanilla Birthday",
      description: "Timeless vanilla sponge with buttercream frosting and sprinkles",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop",
      category: 'birthday',
      popular: true,
      customizable: true,
      sizes: ['6"', '8"', '10"'],
      flavors: ['Vanilla', 'Chocolate', 'Strawberry']
    },
    {
      id: 2,
      name: "Chocolate Dream",
      description: "Rich chocolate cake with chocolate ganache and fresh berries",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=300&fit=crop",
      category: 'birthday',
      popular: true,
      customizable: true,
      sizes: ['6"', '8"', '10"'],
      flavors: ['Dark Chocolate', 'Milk Chocolate', 'White Chocolate']
    },
    {
      id: 3,
      name: "Rainbow Layer Cake",
      description: "Six colorful layers with cream cheese frosting",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=300&fit=crop",
      category: 'birthday',
      popular: false,
      customizable: true,
      sizes: ['6"', '8"', '10"'],
      flavors: ['Rainbow', 'Unicorn', 'Custom Colors']
    },

    // Wedding Cakes
    {
      id: 4,
      name: "Elegant White Wedding",
      description: "Three-tier fondant cake with delicate floral decorations",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=300&h=300&fit=crop",
      category: 'wedding',
      popular: true,
      customizable: true,
      sizes: ['3-Tier', '4-Tier', '5-Tier'],
      flavors: ['Vanilla', 'Almond', 'Lemon']
    },
    {
      id: 5,
      name: "Rustic Buttercream Wedding",
      description: "Semi-naked cake with fresh flowers and rustic buttercream",
      price: 179.99,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=300&h=300&fit=crop",
      category: 'wedding',
      popular: false,
      customizable: true,
      sizes: ['2-Tier', '3-Tier', '4-Tier'],
      flavors: ['Carrot', 'Red Velvet', 'Spice']
    },

    // Cupcakes
    {
      id: 6,
      name: "Assorted Cupcake Dozen",
      description: "Mix of vanilla, chocolate, and red velvet cupcakes",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=300&h=300&fit=crop",
      category: 'cupcakes',
      popular: true,
      customizable: false,
      sizes: ['Standard'],
      flavors: ['Vanilla', 'Chocolate', 'Red Velvet', 'Mix']
    },
    {
      id: 7,
      name: "Mini Cupcake Bites",
      description: "Bite-sized cupcakes perfect for parties and events",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=300&fit=crop",
      category: 'cupcakes',
      popular: false,
      customizable: true,
      sizes: ['Mini (24pc)', 'Small (12pc)'],
      flavors: ['Assorted', 'Single Flavor']
    },

    // Bento Cakes
    {
      id: 8,
      name: "Korean Bento Cake",
      description: "Adorable mini cake with cute decorations and messages",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop",
      category: 'bento',
      popular: true,
      customizable: true,
      sizes: ['4" Square'],
      flavors: ['Vanilla', 'Chocolate', 'Matcha', 'Taro']
    },
    {
      id: 9,
      name: "Lunchbox Cake Special",
      description: "Perfect for gifting with personalized messages",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=300&fit=crop",
      category: 'bento',
      popular: false,
      customizable: true,
      sizes: ['4" Square', '6" Round'],
      flavors: ['Strawberry', 'Oreo', 'Pistachio']
    },

    // Seasonal Specials
    {
      id: 10,
      name: "Holiday Gingerbread House",
      description: "Festive gingerbread cake with holiday decorations",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300&h=300&fit=crop",
      category: 'seasonal',
      popular: true,
      customizable: false,
      sizes: ['Standard'],
      flavors: ['Gingerbread Spice']
    },
    {
      id: 11,
      name: "Valentine's Heart Cake",
      description: "Romantic heart-shaped cake with rose decorations",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1518047601542-79f18c655718?w=300&h=300&fit=crop",
      category: 'seasonal',
      popular: false,
      customizable: true,
      sizes: ['6" Heart', '8" Heart'],
      flavors: ['Red Velvet', 'Strawberry', 'Raspberry']
    }
  ];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => [...prev, { ...item, quantity: 1, selectedSize: item.sizes[0], selectedFlavor: item.flavors[0] }]);
    // You could add toast notification here
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <>
      <Helmet>
        <title>Menu - Cuppie Cake</title>
        <meta name="description" content="Browse our complete menu of delicious cakes, cupcakes, and custom creations" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-rose-50 to-pink-100 py-16 mt-16">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                Our Delicious Menu
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                From classic birthday cakes to elegant wedding creations, discover our complete collection of handcrafted delights
              </p>
            </motion.div>
          </div>
        </section>

        {/* Menu Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {menuCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="lg"
                  iconName={category.icon}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 ${activeCategory === category.id
                    ? 'bg-rose-500 hover:bg-rose-600 text-white'
                    : 'border-rose-200 text-rose-600 hover:bg-rose-50'
                  }`}
                >
                  {category.name}
                </Button>
              ))}
            </div>

            {/* Menu Items */}
            <div className="max-w-6xl mx-auto">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 mb-8 overflow-hidden"
                >
                  <div className="md:flex">
                    {/* Image */}
                    <div className="md:w-1/3 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-64 md:h-full object-cover"
                      />
                      {item.popular && (
                        <div className="absolute top-4 left-4 bg-rose-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Popular
                        </div>
                      )}
                      {item.customizable && (
                        <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Customizable
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="md:w-2/3 p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <span className="flex items-center gap-1">
                                <Icon name="Star" size={16} className="text-yellow-500" />
                                Featured
                              </span>
                              <span>{item.sizes.join(', ')}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-rose-600">
                              {formatPrice(item.price)}
                            </div>
                            <div className="text-sm text-gray-500">starting at</div>
                          </div>
                        </div>

                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Available Sizes</h4>
                            <div className="flex flex-wrap gap-2">
                              {item.sizes.map((size) => (
                                <span key={size} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Flavor Options</h4>
                            <div className="flex flex-wrap gap-2">
                              {item.flavors.map((flavor) => (
                                <span key={flavor} className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-sm">
                                  {flavor}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          Made fresh to order • Custom designs available
                        </div>
                        <Button
                          variant="default"
                          size="lg"
                          iconName="ShoppingCart"
                          onClick={() => addToCart(item)}
                          className="bg-rose-500 hover:bg-rose-600"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <Icon name="Search" size={64} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-600">Try selecting a different category</p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-rose-500 to-pink-600 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Don't see what you're looking for?
            </h2>
            <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto">
              Our expert bakers can create any custom design you can imagine. Let's discuss your vision!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-rose-600"
                asChild
              >
                <a href="/3d-custom-cake-designer">Design Your Own</a>
              </Button>
              <Button
                variant="default"
                size="lg"
                className="bg-white text-rose-600 hover:bg-gray-100"
                asChild
              >
                <a href="/contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Menu;
