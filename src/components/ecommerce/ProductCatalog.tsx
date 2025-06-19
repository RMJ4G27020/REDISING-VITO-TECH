import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Filter, Grid, List, Star, ShoppingCart, Heart, Truck, Shield } from 'lucide-react'
import type { Product, Category, FilterOptions } from '../../types/store'

interface ProductCatalogProps {
  categories: Category[]
  products: Product[]
  filters: FilterOptions
  searchQuery: string
  onProductClick: (product: Product) => void
  onAddToCart: (product: Product, quantity?: number) => void
  onFiltersChange: (filters: FilterOptions) => void
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({
  categories,
  products,
  filters,
  searchQuery,
  onProductClick,
  onAddToCart,
  onFiltersChange
}) => {
  console.log('ProductCatalog rendering with', products.length, 'products')

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)

  // Filter and search products
  const filteredProducts = useMemo(() => {
    console.log('Filtering products with query:', searchQuery, 'filters:', filters)
    
    let filtered = products

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        filters.categories.includes(product.category)
      )
    }

    // Price range filter
    filtered = filtered.filter(product =>
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    )

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter(product =>
        filters.brands.includes(product.brand)
      )
    }

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating)
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock)
    }

    // Sort products
    switch (filters.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        filtered.sort((a, b) => b.id - a.id)
        break
      case 'bestseller':
      default:
        // Keep original order (bestsellers first)
        break
    }

    return filtered
  }, [products, searchQuery, filters])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price)
  }

  const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group ${
        viewMode === 'list' ? 'flex' : ''
      }`}
      onClick={() => onProductClick(product)}
    >
      {/* Product Image */}
      <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'h-48'} bg-gray-100 overflow-hidden`}>
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-center text-blue-400">
            <ShoppingCart className="w-12 h-12 mx-auto mb-2" />
            <span className="text-sm">Imagen del producto</span>
          </div>
        </div>
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 text-xs font-bold rounded-full ${
              product.badge === 'Más vendido' ? 'bg-green-500 text-white' :
              product.badge === 'Nuevo' ? 'bg-blue-500 text-white' :
              product.badge === 'Recomendado' ? 'bg-orange-500 text-white' :
              'bg-gray-500 text-white'
            }`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Discount */}
        {product.discount && product.discount > 0 && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-500 text-white px-2 py-1 text-xs font-bold rounded-full">
              -{product.discount}%
            </span>
          </div>
        )}

        {/* Wishlist */}
        <button 
          className="absolute bottom-3 right-3 p-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
          onClick={(e) => {
            e.stopPropagation()
            console.log('Add to wishlist:', product.name)
          }}
        >
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
      </div>

      {/* Product Info */}
      <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-sm text-blue-600 font-medium mb-1">{product.category}</p>
            <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {product.rating} ({product.reviewCount} reseñas)
          </span>
        </div>

        {/* Description (list view only) */}
        {viewMode === 'list' && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Features (list view only) */}
        {viewMode === 'list' && (
          <div className="mb-4">
            <ul className="text-sm text-gray-600 space-y-1">
              {product.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-black text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <Truck className="w-4 h-4 mr-1" />
              <span>Envío gratis en compras +$2,000</span>
            </div>
          </div>
        </div>

        {/* Stock Status */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            {product.inStock ? (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm text-green-600 font-medium">
                  {product.stockCount > 10 ? 'En stock' : `Últimas ${product.stockCount} unidades`}
                </span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                <span className="text-sm text-red-600 font-medium">Agotado</span>
              </>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Shield className="w-4 h-4 mr-1" />
            <span>Garantía incluida</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onAddToCart(product)
          }}
          disabled={!product.inStock}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center ${
            product.inStock
              ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          {product.inStock ? 'Agregar al carrito' : 'Agotado'}
        </button>
      </div>
    </motion.div>
  )

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Categories Banner */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                const newCategories = filters.categories.includes(category.name)
                  ? filters.categories.filter(c => c !== category.name)
                  : [...filters.categories, category.name]
                onFiltersChange({ ...filters, categories: newCategories })
              }}
              className={`p-4 rounded-lg text-left transition-all duration-300 ${
                filters.categories.includes(category.name)
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              <h3 className="font-semibold mb-1">{category.name}</h3>
              <p className={`text-sm ${
                filters.categories.includes(category.name) ? 'text-blue-100' : 'text-gray-600'
              }`}>
                {category.productCount} productos
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">
            {filteredProducts.length} productos encontrados
          </span>
          
          {(filters.categories.length > 0 || searchQuery) && (
            <div className="flex items-center space-x-2">
              {filters.categories.map(category => (
                <span
                  key={category}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
                >
                  {category}
                  <button
                    onClick={() => {
                      const newCategories = filters.categories.filter(c => c !== category)
                      onFiltersChange({ ...filters, categories: newCategories })
                    }}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {/* Sort */}
          <select
            value={filters.sortBy}
            onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value as any })}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="bestseller">Más vendidos</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="rating">Mejor valorados</option>
            <option value="newest">Más recientes</option>
          </select>

          {/* View Mode */}
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>

          {/* Filters */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
              showFilters ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-5 h-5 mr-2" />
            Filtros
          </button>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="flex-1 overflow-auto p-6">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No se encontraron productos
            </h3>
            <p className="text-gray-500">
              Intenta ajustar los filtros o buscar con otros términos
            </p>
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-6'
          }`}>
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductCatalog