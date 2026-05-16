import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, X } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories, brands } from '../data/products';
import type { FilterState, SortOption } from '../types';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get('category') || 'all',
    priceRange: [0, 1000],
    rating: 0,
    inStock: false,
    brands: [],
    sort: (searchParams.get('sort') as SortOption) || 'featured',
  });

  const searchQuery = searchParams.get('q') || '';
  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (filters.category !== 'all') params.set('category', filters.category);
    else params.delete('category');

    if (filters.sort !== 'featured') params.set('sort', filters.sort);
    else params.delete('sort');

    setSearchParams(params, { replace: true });
  }, [filters.category, filters.sort, searchParams, setSearchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }

    if (filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }
    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
    switch (filters.sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      default: break;
    }

    return result;
  }, [filters, searchQuery]);

  return (
    <div className="container py-sp-8 md:py-sp-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-sp-6 mb-sp-10">
        <div>
          <h1 className="text-fs-3xl font-display font-bold mb-sp-2">
            {filters.category === 'all' ? 'All Products' : filters.category}
          </h1>
          <p className="text-text-2 text-fs-sm">Showing {filteredProducts.length} results</p>
        </div>

        <div className="flex items-center gap-sp-4 w-full md:w-auto">
          <button
            className="btn btn-secondary flex-1 md:flex-none lg:hidden"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={18} /> Filters
          </button>

          <div className="relative flex-1 md:flex-none group">
            <select
              className="w-full appearance-none bg-surface border border-border-2 rounded-r-md px-sp-4 py-sp-2 text-text text-fs-sm cursor-pointer pr-10 focus:border-accent outline-none"
              value={filters.sort}
              onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value as SortOption }))}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-3 group-hover:text-text transition-colors" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-sp-10 items-start">
        <aside className="hidden lg:block w-[280px] flex-none space-y-sp-10 sticky top-24">
          <FilterContent filters={filters} setFilters={setFilters} />
        </aside>

        {isFilterOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-[300px] bg-bg-2 border-l border-border p-sp-6 animate-slide-in-right overflow-y-auto">
              <div className="flex justify-between items-center mb-sp-8">
                <h3 className="text-fs-xl font-bold">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-surface rounded-full transition-colors"><X size={24} /></button>
              </div>
              <FilterContent filters={filters} setFilters={setFilters} />
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0 w-full">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-sp-6 md:gap-sp-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-sp-20 text-center gap-sp-4">
              <div className="w-16 h-16 bg-surface-2 rounded-full grid place-items-center text-text-3 mb-sp-2">
                <Filter size={32} />
              </div>
              <h2 className="text-fs-xl font-bold">No products found</h2>
              <p className="text-text-2 max-w-[320px]">Try adjusting your filters or search terms to find what you're looking for.</p>
              <button 
                className="btn btn-primary mt-sp-4"
                onClick={() => setFilters({
                  category: 'all',
                  priceRange: [0, 1000],
                  rating: 0,
                  inStock: false,
                  brands: [],
                  sort: 'featured'
                })}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const FilterContent: React.FC<{ filters: FilterState, setFilters: React.Dispatch<React.SetStateAction<FilterState>> }> = ({ filters, setFilters }) => (
  <div className="space-y-sp-10">
    <div className="space-y-sp-4">
      <h4 className="text-fs-xs font-bold uppercase tracking-widest text-text-3">Category</h4>
      <div className="flex flex-col gap-sp-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
            className={`text-left px-sp-3 py-sp-2 rounded-r-md transition-all ${filters.category === cat.id ? 'bg-accent/10 text-accent font-bold' : 'text-text-2 hover:bg-surface hover:text-text'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>

    <div className="space-y-sp-4">
      <h4 className="text-fs-xs font-bold uppercase tracking-widest text-text-3">Price Range</h4>
      <div className="space-y-sp-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-sp-2">
          <input
            type="number"
            className="input w-full min-w-0"
            value={filters.priceRange[0]}
            onChange={e => setFilters(prev => ({ ...prev, priceRange: [Number(e.target.value), prev.priceRange[1]] }))}
          />
          <span className="text-text-3">to</span>
          <input
            type="number"
            className="input w-full min-w-0"
            value={filters.priceRange[1]}
            onChange={e => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], Number(e.target.value)] }))}
          />
        </div>
      </div>
    </div>

    <div className="space-y-sp-4">
      <h4 className="text-fs-xs font-bold uppercase tracking-widest text-text-3">Brands</h4>
      <div className="flex flex-col gap-sp-2">
        {brands.map(brand => (
          <label key={brand} className="flex items-center gap-sp-3 cursor-pointer group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-border-2 bg-surface text-accent focus:ring-accent accent-accent"
              checked={filters.brands.includes(brand)}
              onChange={e => {
                const newBrands = e.target.checked 
                  ? [...filters.brands, brand]
                  : filters.brands.filter(b => b !== brand);
                setFilters(prev => ({ ...prev, brands: newBrands }));
              }}
            />
            <span className="text-fs-sm text-text-2 group-hover:text-text transition-colors">{brand}</span>
          </label>
        ))}
      </div>
    </div>
  </div>
);

export default Shop;
